import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, User, FileText, Video, Bot, Bell, FolderOpen, Settings, LogOut, BriefcaseBusiness
} from "lucide-react";

export default function CandidateSidebar() {
  const location = useLocation();
  const { signOut, profile } = useAuth();
  const navigate = useNavigate();
  const { t, dir } = useLanguage();

  const candidateNav = [
    { label: t("nav.dashboard"), icon: LayoutDashboard, path: "/candidate/dashboard" },
    { label: t("nav.profile"), icon: User, path: "/candidate/profile" },
    { label: t("nav.applications"), icon: FileText, path: "/candidate/applications" },
    { label: t("nav.interviews"), icon: Video, path: "/candidate/interviews" },
    { label: t("nav.documents"), icon: FolderOpen, path: "/candidate/documents" },
    { label: t("nav.ai_coach"), icon: Bot, path: "/candidate/ai-coach" },
    { label: t("nav.notifications"), icon: Bell, path: "/candidate/notifications" },
    { label: t("nav.settings"), icon: Settings, path: "/candidate/settings" },
  ];

  function handleSignOut() {
    signOut();
    navigate("/candidate/login", { replace: true });
  }

  return (
    <aside className={`fixed top-0 z-40 flex h-screen w-64 flex-col bg-sidebar border-sidebar-border ${dir === "rtl" ? "right-0 border-l" : "left-0 border-r"}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
          <BriefcaseBusiness className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h1 className="text-base font-bold text-sidebar-primary-foreground tracking-tight">{t("app.name")}</h1>
          <p className="text-[11px] text-sidebar-foreground/60">{t("app.candidate_portal")}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {candidateNav.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className={cn("h-4.5 w-4.5", isActive && "text-sidebar-primary")} />
              {item.label}
              {isActive && <div className={`${dir === "rtl" ? "mr-auto" : "ml-auto"} h-1.5 w-1.5 rounded-full bg-sidebar-primary animate-pulse-teal`} />}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
            {(profile?.name || "C").split(" ").map(n => n[0]).join("")}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-sidebar-accent-foreground truncate">{profile?.name || "Candidate"}</p>
            <p className="text-[10px] text-sidebar-foreground/60">{t("app.candidate_portal")}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-destructive transition-colors mt-1"
        >
          <LogOut className="h-3.5 w-3.5" />
          {t("common.sign_out")}
        </button>
      </div>
    </aside>
  );
}
