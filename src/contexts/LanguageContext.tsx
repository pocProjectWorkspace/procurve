import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "ar";

interface Translations {
  [key: string]: string;
}

const en: Translations = {
  // Common
  "app.name": "Your Hiring Partner",
  "app.candidate_portal": "Candidate Portal",
  "common.send": "Send",
  "common.verify": "Verify",
  "common.continue": "Continue",
  "common.resend": "Resend",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.back": "Back",
  "common.loading": "Loading...",
  "common.online": "Online",
  "common.sign_out": "Sign out",

  // Nav
  "nav.dashboard": "Dashboard",
  "nav.profile": "My Profile",
  "nav.applications": "Applications",
  "nav.interviews": "Interviews",
  "nav.documents": "Documents",
  "nav.ai_coach": "AI Assistant",
  "nav.notifications": "Notifications",
  "nav.settings": "Settings",

  // Signup
  "signup.title": "Create Your Account",
  "signup.subtitle": "Start your application journey",
  "signup.phone_label": "Phone Number",
  "signup.phone_placeholder": "Enter your phone number",
  "signup.send_otp": "Send OTP via WhatsApp",
  "signup.consent": "By continuing, you agree to receive WhatsApp messages for verification.",
  "signup.have_account": "Already have an account? Sign in",
  "signup.internal_staff": "Internal staff? Login here →",
  "signup.name_placeholder": "Full name (optional)",
  "signup.search_country": "Search country...",

  // OTP
  "otp.title": "Verify Your Phone",
  "otp.subtitle": "Enter the 6-digit code sent via WhatsApp to",
  "otp.demo_hint": "Demo Mode: Use OTP code 123456",
  "otp.verify_btn": "Verify & Continue",
  "otp.resend_btn": "Resend OTP",
  "otp.resend_in": "Resend in",
  "otp.invalid": "Invalid code or expired",
  "otp.didnt_receive": "Didn't receive the code?",

  // Dashboard
  "dashboard.welcome": "Welcome",
  "dashboard.upcoming_interview": "Upcoming Interview",
  "dashboard.tasks": "Tasks Checklist",
  "dashboard.ai_coach": "AI Interview Coach",
  "dashboard.recent_updates": "Recent Updates",
  "dashboard.active_apps": "Active Application",
  "dashboard.interviews_done": "Interviews Done",
  "dashboard.join_interview": "Join Interview Room",
  "dashboard.prepare_ai": "Prepare with AI Coach",
  "dashboard.join_tooltip": "Join button opens 10 minutes before scheduled start",
  "dashboard.start_coaching": "Start Coaching",

  // AI Coach
  "ai.title": "AI Assistant",
  "ai.subtitle": "Your Hiring Partner",
  "ai.placeholder": "Type a message…",
  "ai.clear": "Clear chat",
  "ai.request_help": "Request Help from Recruiter",
  "ai.help_sent": "Request sent to recruiter/HR.",
  "ai.chip_requirements": "Explain job requirements",
  "ai.chip_practice": "Practice interview questions",
  "ai.chip_mock": "Mock interview",
  "ai.chip_review": "Review previous round",
  "ai.chip_prep": "Prepare for next interview",
  "ai.chip_improve": "Help me improve my answers",
  "ai.guardrail": "I can't access internal notes, but I can help you prepare using your profile and the job requirements.",
  "ai.summary_pending": "Summary will be available after HR review.",
  "ai.typing": "Typing…",

  // Profile
  "profile.title": "My Profile",
  "profile.edit": "Edit Profile",

  // Interviews
  "interviews.upcoming": "Upcoming",
  "interviews.past": "Past",

  // Settings
  "settings.title": "Settings",
  "settings.language": "Language",
  "settings.theme": "Theme",
  "settings.light": "Light",
  "settings.dark": "Dark",
};

const ar: Translations = {
  // Common
  "app.name": "شريكك في التوظيف",
  "app.candidate_portal": "بوابة المرشح",
  "common.send": "إرسال",
  "common.verify": "تحقق",
  "common.continue": "متابعة",
  "common.resend": "إعادة إرسال",
  "common.cancel": "إلغاء",
  "common.save": "حفظ",
  "common.back": "رجوع",
  "common.loading": "جاري التحميل...",
  "common.online": "متصل",
  "common.sign_out": "تسجيل الخروج",

  // Nav
  "nav.dashboard": "لوحة القيادة",
  "nav.profile": "ملفي الشخصي",
  "nav.applications": "الطلبات",
  "nav.interviews": "المقابلات",
  "nav.documents": "المستندات",
  "nav.ai_coach": "المساعد الذكي",
  "nav.notifications": "الإشعارات",
  "nav.settings": "الإعدادات",

  // Signup
  "signup.title": "أنشئ حسابك",
  "signup.subtitle": "ابدأ رحلة التقديم",
  "signup.phone_label": "رقم الهاتف",
  "signup.phone_placeholder": "أدخل رقم هاتفك",
  "signup.send_otp": "إرسال رمز التحقق عبر واتساب",
  "signup.consent": "بالمتابعة، أنت توافق على تلقي رسائل واتساب للتحقق.",
  "signup.have_account": "لديك حساب بالفعل؟ سجل دخول",
  "signup.internal_staff": "موظف داخلي؟ سجل دخول من هنا ←",
  "signup.name_placeholder": "الاسم الكامل (اختياري)",
  "signup.search_country": "ابحث عن دولة...",

  // OTP
  "otp.title": "تحقق من هاتفك",
  "otp.subtitle": "أدخل الرمز المكون من 6 أرقام المرسل عبر واتساب إلى",
  "otp.demo_hint": "وضع تجريبي: استخدم الرمز 123456",
  "otp.verify_btn": "تحقق ومتابعة",
  "otp.resend_btn": "إعادة إرسال الرمز",
  "otp.resend_in": "إعادة الإرسال خلال",
  "otp.invalid": "رمز غير صالح أو منتهي الصلاحية",
  "otp.didnt_receive": "لم تستلم الرمز؟",

  // Dashboard
  "dashboard.welcome": "مرحباً",
  "dashboard.upcoming_interview": "المقابلة القادمة",
  "dashboard.tasks": "قائمة المهام",
  "dashboard.ai_coach": "مدرب المقابلات الذكي",
  "dashboard.recent_updates": "آخر التحديثات",
  "dashboard.active_apps": "طلب نشط",
  "dashboard.interviews_done": "مقابلات مكتملة",
  "dashboard.join_interview": "الانضمام لغرفة المقابلة",
  "dashboard.prepare_ai": "التحضير مع المدرب الذكي",
  "dashboard.join_tooltip": "زر الانضمام يفتح قبل 10 دقائق من الموعد",
  "dashboard.start_coaching": "بدء التدريب",

  // AI Coach
  "ai.title": "المساعد الذكي",
  "ai.subtitle": "شريكك في التوظيف",
  "ai.placeholder": "اكتب رسالة…",
  "ai.clear": "مسح المحادثة",
  "ai.request_help": "طلب مساعدة من المسؤول",
  "ai.help_sent": "تم إرسال الطلب إلى المسؤول.",
  "ai.chip_requirements": "شرح متطلبات الوظيفة",
  "ai.chip_practice": "تدريب على أسئلة المقابلة",
  "ai.chip_mock": "مقابلة تجريبية",
  "ai.chip_review": "مراجعة الجولة السابقة",
  "ai.chip_prep": "التحضير للمقابلة القادمة",
  "ai.chip_improve": "ساعدني في تحسين إجاباتي",
  "ai.guardrail": "لا أستطيع الوصول إلى الملاحظات الداخلية، لكن يمكنني مساعدتك في التحضير باستخدام ملفك الشخصي ومتطلبات الوظيفة.",
  "ai.summary_pending": "سيكون الملخص متاحاً بعد مراجعة الموارد البشرية.",
  "ai.typing": "جاري الكتابة…",

  // Profile
  "profile.title": "ملفي الشخصي",
  "profile.edit": "تعديل الملف",

  // Interviews
  "interviews.upcoming": "القادمة",
  "interviews.past": "السابقة",

  // Settings
  "settings.title": "الإعدادات",
  "settings.language": "اللغة",
  "settings.theme": "المظهر",
  "settings.light": "فاتح",
  "settings.dark": "داكن",
};

const translations: Record<Language, Translations> = { en, ar };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem("app_lang") as Language) || "en";
  });

  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("app_lang", language);
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [language, dir]);

  function setLanguage(lang: Language) {
    setLanguageState(lang);
  }

  function t(key: string): string {
    return translations[language][key] || translations.en[key] || key;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
