import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, serviceKey);

  // GET = Meta webhook verification
  if (req.method === "GET") {
    const url = new URL(req.url);
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge");

    const verifyToken = Deno.env.get("WHATSAPP_VERIFY_TOKEN") || "hireops_webhook_verify";

    if (mode === "subscribe" && token === verifyToken) {
      console.log("Webhook verified");
      return new Response(challenge, { status: 200, headers: corsHeaders });
    }
    return new Response("Forbidden", { status: 403, headers: corsHeaders });
  }

  // POST = incoming webhook events
  if (req.method === "POST") {
    try {
      const body = await req.json();

      const entries = body?.entry ?? [];
      for (const entry of entries) {
        const changes = entry?.changes ?? [];
        for (const change of changes) {
          const value = change?.value;
          if (!value) continue;

          // Process status updates
          const statuses = value?.statuses ?? [];
          for (const status of statuses) {
            const externalId = status.id;
            const newStatus = status.status; // sent, delivered, read, failed
            const timestamp = status.timestamp
              ? new Date(parseInt(status.timestamp) * 1000).toISOString()
              : new Date().toISOString();

            const updateData: Record<string, string> = { status: newStatus };
            if (newStatus === "delivered") updateData.delivered_at = timestamp;
            if (newStatus === "read") updateData.read_at = timestamp;
            if (newStatus === "failed") {
              updateData.error_message =
                status.errors?.[0]?.title || "Delivery failed";
            }

            await supabase
              .from("whatsapp_messages")
              .update(updateData)
              .eq("external_message_id", externalId);
          }

          // Process incoming messages
          const messages = value?.messages ?? [];
          const contacts = value?.contacts ?? [];

          for (const msg of messages) {
            const senderPhone = msg.from;
            const contactName =
              contacts.find((c: { wa_id: string }) => c.wa_id === senderPhone)
                ?.profile?.name ?? "Unknown";
            const messageBody =
              msg.text?.body || msg.caption || `[${msg.type}]`;

            // Log inbound message
            await supabase.from("whatsapp_messages").insert({
              direction: "inbound",
              phone_e164: `+${senderPhone}`,
              message_body: messageBody,
              status: "delivered",
              external_message_id: msg.id,
              metadata: { sender_name: contactName, type: msg.type },
              delivered_at: new Date().toISOString(),
            });

            // Auto opt-in if candidate sends a message
            await supabase
              .from("candidate_messaging_consent")
              .upsert(
                {
                  phone_e164: `+${senderPhone}`,
                  candidate_id: "00000000-0000-0000-0000-000000000000", // placeholder
                  opted_in: true,
                  opted_in_at: new Date().toISOString(),
                  consent_source: "whatsapp",
                },
                { onConflict: "candidate_id,phone_e164", ignoreDuplicates: true }
              );
          }
        }
      }

      return new Response(JSON.stringify({ status: "ok" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch (err) {
      console.error("Webhook processing error:", err);
      // Always return 200 to Meta to prevent retries
      return new Response(JSON.stringify({ status: "error" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  }

  return new Response("Method not allowed", { status: 405, headers: corsHeaders });
});
