import { useState, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles, User, Phone, ArrowRight, Loader2, ChevronDown, Search, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { countries, Country, toE164, isValidE164 } from "@/data/countries";
import { DEMO_MODE } from "@/config/demoConfig";

export default function CandidateSignup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]); // UAE default
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { t, language, dir } = useLanguage();

  const e164 = toE164(selectedCountry.dialCode, phone);
  const isValid = name.trim().length >= 2 && phone.replace(/\D/g, "").length >= 7 && isValidE164(e164);

  const filteredCountries = useMemo(() => {
    if (!countrySearch) return countries;
    const q = countrySearch.toLowerCase();
    return countries.filter(
      c => c.name.toLowerCase().includes(q) || c.nameAr.includes(q) || c.dialCode.includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);

    if (DEMO_MODE) {
      sessionStorage.setItem("candidate_signup", JSON.stringify({ name, phone: e164 }));
      setLoading(false);
      navigate("/candidate/verify-otp");
      return;
    }

    // Real flow: call edge function to send WhatsApp OTP
    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ phone_e164: e164, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send OTP");

      sessionStorage.setItem("candidate_signup", JSON.stringify({ name, phone: e164 }));
      navigate("/candidate/verify-otp");
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex" dir={dir}>
      {/* Left branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-hero-gradient items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20 backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-accent" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary-foreground mb-4 tracking-tight">{t("app.name")}</h1>
          <p className="text-primary-foreground/70 text-lg">{t("app.candidate_portal")}</p>
          <div className="mt-8 flex items-center justify-center gap-2 text-primary-foreground/50 text-sm">
            <MessageCircle className="h-4 w-4" />
            <span>{language === "ar" ? "التحقق عبر واتساب" : "WhatsApp Verified"}</span>
          </div>
        </div>
      </div>

      {/* Right signup form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Sparkles className="h-5 w-5 text-accent-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">{t("app.name")}</h1>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-1">{t("signup.title")}</h2>
          <p className="text-sm text-muted-foreground mb-8">{t("signup.subtitle")}</p>

          <form onSubmit={handleSendOtp} className="space-y-4">
            {/* Name field */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={t("signup.name_placeholder")}
                value={name}
                onChange={e => setName(e.target.value)}
                className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Country + Phone */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground">{t("signup.phone_label")}</label>
              <div className="flex gap-2">
                {/* Country picker button */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowCountryPicker(!showCountryPicker)}
                    className="flex h-11 items-center gap-1.5 rounded-lg border border-input bg-background px-3 text-sm hover:bg-muted transition-colors min-w-[120px]"
                  >
                    <span className="text-lg">{selectedCountry.flag}</span>
                    <span className="text-foreground font-medium">{selectedCountry.dialCode}</span>
                    <ChevronDown className="h-3 w-3 text-muted-foreground" />
                  </button>

                  <AnimatePresence>
                    {showCountryPicker && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="absolute z-50 top-12 left-0 w-72 max-h-64 rounded-lg border border-border bg-card shadow-elevated overflow-hidden"
                      >
                        <div className="p-2 border-b border-border">
                          <div className="relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                            <input
                              type="text"
                              placeholder={t("signup.search_country")}
                              value={countrySearch}
                              onChange={e => setCountrySearch(e.target.value)}
                              className="h-9 w-full rounded-md border border-input bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                              autoFocus
                            />
                          </div>
                        </div>
                        <div className="overflow-y-auto max-h-48">
                          {filteredCountries.map(c => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => { setSelectedCountry(c); setShowCountryPicker(false); setCountrySearch(""); }}
                              className={`flex w-full items-center gap-3 px-3 py-2.5 text-sm hover:bg-muted/50 transition-colors ${
                                c.code === selectedCountry.code ? "bg-accent/10 text-accent" : "text-foreground"
                              }`}
                            >
                              <span className="text-lg">{c.flag}</span>
                              <span className="flex-1 text-start truncate">{language === "ar" ? c.nameAr : c.name}</span>
                              <span className="text-xs text-muted-foreground">{c.dialCode}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Phone input */}
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="tel"
                    placeholder={selectedCountry.placeholder}
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              {phone && !isValid && (
                <p className="text-xs text-destructive">{language === "ar" ? "رقم هاتف غير صالح" : "Invalid phone number"}</p>
              )}
            </div>

            {/* Consent */}
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <MessageCircle className="inline h-3 w-3 mr-1" />
              {t("signup.consent")}
            </p>

            {DEMO_MODE && (
              <div className="rounded-lg bg-accent/10 border border-accent/20 p-3">
                <p className="text-xs text-accent font-medium">
                  {language === "ar" ? "وضع تجريبي: سيتم قبول الرمز 123456" : "Demo Mode: OTP 123456 will be accepted"}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !isValid}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent text-accent-foreground font-semibold text-sm shadow-teal hover:brightness-110 transition disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  {t("signup.send_otp")}
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <Link to="/candidate/login" className="text-xs text-accent hover:underline block">{t("signup.have_account")}</Link>
            <Link to="/login" className="text-xs text-muted-foreground hover:underline block">{t("signup.internal_staff")}</Link>
          </div>
        </motion.div>
      </div>

      {/* Click outside to close country picker */}
      {showCountryPicker && (
        <div className="fixed inset-0 z-40" onClick={() => setShowCountryPicker(false)} />
      )}
    </div>
  );
}
