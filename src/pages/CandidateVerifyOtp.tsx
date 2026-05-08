import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ShieldCheck, ArrowRight, Loader2, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";
import { DEMO_MODE, DEMO_OTP } from "@/config/demoConfig";

export default function CandidateVerifyOtp() {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [resendCount, setResendCount] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { toast } = useToast();
  const { enterDemo } = useAuth();
  const navigate = useNavigate();
  const { t, dir } = useLanguage();

  const signupData = JSON.parse(sessionStorage.getItem("candidate_signup") || "{}");
  const otpString = otp.join("");

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer <= 0) return;
    const interval = setInterval(() => setResendTimer(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  function handleDigitChange(index: number, value: string) {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...otp];
    for (let i = 0; i < 6; i++) next[i] = pasted[i] || "";
    setOtp(next);
    const focusIdx = Math.min(pasted.length, 5);
    inputRefs.current[focusIdx]?.focus();
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    if (otpString.length !== 6) return;
    setLoading(true);

    if (DEMO_MODE) {
      if (otpString === DEMO_OTP) {
        const demoName = signupData.name || "Candidate";
        sessionStorage.removeItem("candidate_signup");
        enterDemo("candidate", demoName);
        navigate("/candidate/dashboard", { replace: true });
      } else {
        toast({ title: t("otp.invalid"), variant: "destructive" });
      }
      setLoading(false);
      return;
    }

    // Real flow
    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ phone_e164: signupData.phone, otp: otpString, name: signupData.name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("otp.invalid"));

      sessionStorage.removeItem("candidate_signup");
      // In real mode, the edge function would return a session token
      toast({ title: "Verified!", description: "Welcome to the portal." });
      navigate("/candidate/dashboard", { replace: true });
    } catch (err: any) {
      toast({ title: t("otp.invalid"), variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (resendTimer > 0 || resendCount >= 3) return;
    setResendTimer(60);
    setResendCount(prev => prev + 1);
    
    if (DEMO_MODE) {
      toast({ title: "OTP Resent", description: "Use 123456 for demo." });
      return;
    }

    try {
      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ phone_e164: signupData.phone, name: signupData.name }),
      });
      toast({ title: "OTP Resent" });
    } catch {
      toast({ title: "Failed to resend", variant: "destructive" });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8" dir={dir}>
      <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
            <Sparkles className="h-5 w-5 text-accent-foreground" />
          </div>
          <h1 className="text-xl font-bold text-foreground">{t("app.name")}</h1>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
            <ShieldCheck className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("otp.title")}</h2>
            <p className="text-sm text-muted-foreground">
              {t("otp.subtitle")} <span className="font-medium text-foreground">{signupData.phone || ""}</span>
            </p>
          </div>
        </div>

        {DEMO_MODE && (
          <div className="rounded-lg bg-accent/10 border border-accent/20 p-3 mb-6">
            <p className="text-xs text-accent font-medium">{t("otp.demo_hint")}</p>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-6">
          {/* 6-box OTP input */}
          <div className="flex justify-center gap-3" dir="ltr">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleDigitChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                onPaste={i === 0 ? handlePaste : undefined}
                className="h-14 w-12 rounded-lg border border-input bg-background text-center text-2xl font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-accent transition-all"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || otpString.length !== 6}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent text-accent-foreground font-semibold text-sm shadow-teal hover:brightness-110 transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
              <>
                {t("otp.verify_btn")}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground mb-2">{t("otp.didnt_receive")}</p>
          <button
            onClick={handleResend}
            disabled={resendTimer > 0 || resendCount >= 3}
            className="text-xs text-accent hover:underline disabled:text-muted-foreground disabled:no-underline"
          >
            {resendTimer > 0
              ? `${t("otp.resend_in")} ${resendTimer}s`
              : resendCount >= 3
                ? (dir === "rtl" ? "تم الوصول للحد الأقصى" : "Max resends reached")
                : t("otp.resend_btn")}
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
          <MessageCircle className="h-3 w-3" />
          <span>{dir === "rtl" ? "تم إرسال الرمز عبر واتساب" : "OTP sent via WhatsApp"}</span>
        </div>
      </motion.div>
    </div>
  );
}
