import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface SendRequest {
  phone_e164: string;
  candidate_id?: string;
  template_name?: string;
  template_variables?: Record<string, string>;
  message_body?: string;
  provider_id?: string;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    // Validate auth
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: claimsData, error: claimsError } = await userClient.auth.getClaims(
      authHeader.replace("Bearer ", "")
    );
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body: SendRequest = await req.json();
    const { phone_e164, candidate_id, template_name, template_variables, message_body, provider_id } = body;

    if (!phone_e164) {
      return new Response(JSON.stringify({ error: "phone_e164 is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check opt-in consent
    if (candidate_id) {
      const { data: consent } = await supabase
        .from("candidate_messaging_consent")
        .select("opted_in")
        .eq("candidate_id", candidate_id)
        .eq("phone_e164", phone_e164)
        .single();

      if (!consent?.opted_in) {
        return new Response(
          JSON.stringify({ error: "Candidate has not opted in to messaging" }),
          { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // Rate limiting: max 5 per minute per phone
    const oneMinuteAgo = new Date(Date.now() - 60_000).toISOString();
    const { count: recentCount } = await supabase
      .from("whatsapp_messages")
      .select("id", { count: "exact", head: true })
      .eq("phone_e164", phone_e164)
      .eq("direction", "outbound")
      .gte("created_at", oneMinuteAgo);

    if ((recentCount ?? 0) >= 5) {
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded: max 5 messages per minute per number" }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get active provider
    let providerQuery = supabase
      .from("messaging_providers")
      .select("*")
      .eq("is_active", true);

    if (provider_id) {
      providerQuery = providerQuery.eq("id", provider_id);
    } else {
      providerQuery = providerQuery.eq("is_primary", true);
    }

    const { data: provider } = await providerQuery.single();

    if (!provider) {
      return new Response(
        JSON.stringify({ error: "No active messaging provider configured" }),
        { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Resolve template if needed
    let resolvedBody = message_body || "";
    let templateId: string | null = null;

    if (template_name) {
      const { data: template } = await supabase
        .from("whatsapp_templates")
        .select("*")
        .eq("name", template_name)
        .eq("status", "approved")
        .single();

      if (!template) {
        return new Response(
          JSON.stringify({ error: `Template '${template_name}' not found or not approved` }),
          { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      templateId = template.id;
      resolvedBody = template.body_text;

      // Replace variables
      if (template_variables) {
        for (const [key, value] of Object.entries(template_variables)) {
          resolvedBody = resolvedBody.replace(`{{${key}}}`, value);
        }
      }
    }

    // Send via provider (abstraction layer)
    let externalMessageId: string | null = null;
    let sendStatus = "sent";
    let errorMessage: string | null = null;

    try {
      if (provider.provider_type === "cloud_api") {
        // Meta WhatsApp Cloud API
        const config = provider.config as Record<string, string>;
        const accessToken = config.access_token;
        const phoneNumberId = config.phone_number_id;

        if (!accessToken || !phoneNumberId) {
          throw new Error("Cloud API provider missing access_token or phone_number_id in config");
        }

        const waPayload: Record<string, unknown> = {
          messaging_product: "whatsapp",
          to: phone_e164.replace("+", ""),
          type: template_name ? "template" : "text",
        };

        if (template_name) {
          waPayload.template = {
            name: template_name,
            language: { code: "en" },
            components: template_variables
              ? [
                  {
                    type: "body",
                    parameters: Object.values(template_variables).map((v) => ({
                      type: "text",
                      text: v,
                    })),
                  },
                ]
              : [],
          };
        } else {
          waPayload.text = { body: resolvedBody };
        }

        const waResp = await fetch(
          `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(waPayload),
          }
        );

        const waData = await waResp.json();
        if (!waResp.ok) {
          throw new Error(`Cloud API error [${waResp.status}]: ${JSON.stringify(waData)}`);
        }
        externalMessageId = waData.messages?.[0]?.id ?? null;
      } else if (provider.provider_type === "twilio") {
        // Twilio WhatsApp
        const config = provider.config as Record<string, string>;
        const accountSid = config.account_sid;
        const authToken = config.auth_token;
        const fromNumber = config.from_number;

        if (!accountSid || !authToken || !fromNumber) {
          throw new Error("Twilio provider missing account_sid, auth_token, or from_number");
        }

        const twilioResp = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
          {
            method: "POST",
            headers: {
              Authorization: `Basic ${btoa(`${accountSid}:${authToken}`)}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              To: `whatsapp:${phone_e164}`,
              From: `whatsapp:${fromNumber}`,
              Body: resolvedBody,
            }),
          }
        );

        const twilioData = await twilioResp.json();
        if (!twilioResp.ok) {
          throw new Error(`Twilio error [${twilioResp.status}]: ${JSON.stringify(twilioData)}`);
        }
        externalMessageId = twilioData.sid ?? null;
      } else {
        throw new Error(`Unknown provider type: ${provider.provider_type}`);
      }
    } catch (err) {
      sendStatus = "failed";
      errorMessage = err instanceof Error ? err.message : "Unknown send error";
      console.error("Send error:", errorMessage);
    }

    // Log message
    const { data: loggedMessage, error: logError } = await supabase
      .from("whatsapp_messages")
      .insert({
        provider_id: provider.id,
        candidate_id: candidate_id || null,
        direction: "outbound",
        phone_e164,
        template_id: templateId,
        message_body: resolvedBody,
        status: sendStatus,
        external_message_id: externalMessageId,
        error_message: errorMessage,
        sent_at: sendStatus === "sent" ? new Date().toISOString() : null,
      })
      .select()
      .single();

    if (logError) {
      console.error("Failed to log message:", logError);
    }

    return new Response(
      JSON.stringify({
        success: sendStatus === "sent",
        message_id: loggedMessage?.id,
        external_id: externalMessageId,
        status: sendStatus,
        error: errorMessage,
      }),
      {
        status: sendStatus === "sent" ? 200 : 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Unexpected error:", err);
    const msg = err instanceof Error ? err.message : "Internal server error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
