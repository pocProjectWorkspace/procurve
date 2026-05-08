import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { phone_e164, name } = await req.json();
    if (!phone_e164 || !/^\+[1-9]\d{6,14}$/.test(phone_e164)) {
      return new Response(JSON.stringify({ error: "Invalid phone number" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Rate limit: max 3 OTP sends per phone per 10 minutes
    const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from("otp_requests")
      .select("*", { count: "exact", head: true })
      .eq("phone_e164", phone_e164)
      .gte("created_at", tenMinAgo);

    if ((count || 0) >= 3) {
      return new Response(JSON.stringify({ error: "Too many OTP requests. Try again later." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Generate 6-digit OTP
    const otp = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("");

    // Hash OTP using SubtleCrypto
    const encoder = new TextEncoder();
    const data = encoder.encode(otp);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const otpHash = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

    // Store OTP request
    await supabase.from("otp_requests").insert({
      phone_e164,
      otp_hash: otpHash,
      expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      status: "sent",
    });

    // Send WhatsApp message
    const whatsappProvider = Deno.env.get("WHATSAPP_PROVIDER");
    const whatsappToken = Deno.env.get("WHATSAPP_TOKEN");
    const whatsappPhoneId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");

    if (whatsappProvider === "meta" && whatsappToken && whatsappPhoneId) {
      // Meta WhatsApp Business Cloud API
      const templateName = Deno.env.get("WHATSAPP_TEMPLATE_NAME") || "otp_verification";
      await fetch(`https://graph.facebook.com/v18.0/${whatsappPhoneId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${whatsappToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: phone_e164.replace("+", ""),
          type: "template",
          template: {
            name: templateName,
            language: { code: "en" },
            components: [{
              type: "body",
              parameters: [{ type: "text", text: otp }],
            }],
          },
        }),
      });
    } else {
      // No provider configured - log OTP for development
      console.log(`[DEV] OTP for ${phone_e164}: ${otp}`);
    }

    return new Response(JSON.stringify({ success: true, message: "OTP sent" }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("send-otp error:", e);
    return new Response(JSON.stringify({ error: "Failed to send OTP" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
