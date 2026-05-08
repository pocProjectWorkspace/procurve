import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { phone_e164, otp, name } = await req.json();
    if (!phone_e164 || !otp || otp.length !== 6) {
      return new Response(JSON.stringify({ error: "Invalid request" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Find the latest sent OTP for this phone
    const { data: otpRecord } = await supabase
      .from("otp_requests")
      .select("*")
      .eq("phone_e164", phone_e164)
      .eq("status", "sent")
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (!otpRecord) {
      return new Response(JSON.stringify({ error: "Invalid code or expired" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check if locked (5+ attempts)
    if (otpRecord.attempts >= 5) {
      await supabase.from("otp_requests").update({ status: "locked" }).eq("id", otpRecord.id);
      return new Response(JSON.stringify({ error: "Too many attempts. Request a new code." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check expiry
    if (new Date(otpRecord.expires_at) < new Date()) {
      await supabase.from("otp_requests").update({ status: "expired" }).eq("id", otpRecord.id);
      return new Response(JSON.stringify({ error: "Invalid code or expired" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Hash submitted OTP and compare
    const encoder = new TextEncoder();
    const data = encoder.encode(otp);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const submittedHash = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

    if (submittedHash !== otpRecord.otp_hash) {
      // Increment attempts
      await supabase.from("otp_requests")
        .update({ attempts: otpRecord.attempts + 1 })
        .eq("id", otpRecord.id);
      return new Response(JSON.stringify({ error: "Invalid code or expired" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // OTP verified! Mark as verified
    await supabase.from("otp_requests").update({ status: "verified" }).eq("id", otpRecord.id);

    // Create or find auth user for this phone
    // For now, return success - real implementation would create auth session
    return new Response(JSON.stringify({ success: true, verified: true }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("verify-otp error:", e);
    return new Response(JSON.stringify({ error: "Verification failed" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
