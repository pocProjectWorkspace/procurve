import { ReactNode } from "react";
import CandidateSidebar from "./CandidateSidebar";
import { Bell, Globe } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CandidateLayout({ children }: { children: ReactNode }) {
  const { profile } = useAuth();
  const { t, language, setLanguage, dir } = useLanguage();

  return (
    <div className="flex min-h-screen bg-background" dir={dir}>
      <CandidateSidebar />
      <div className={`flex-1 ${dir === "rtl" ? "mr-64" : "ml-64"}`}>
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-md px-8 py-3">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {t("dashboard.welcome")}, {profile?.name?.split(" ")[0] || "Candidate"}
            </h2>
            <p className="text-xs text-muted-foreground">{t("app.candidate_portal")}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 hover:bg-muted transition-colors"
            >
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-medium text-foreground">{language === "en" ? "عربي" : "EN"}</span>
            </button>

            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted transition-colors">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent border-2 border-card" />
            </button>
          </div>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
