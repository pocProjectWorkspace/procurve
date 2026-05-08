import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";
import { Search } from "lucide-react";
import { usePersona } from "@/contexts/PersonaContext";
import NotificationDropdown from "./NotificationDropdown";

const roleDashboardMeta: Record<string, { title: string; subtitle: string }> = {
  recruiter: { title: "Recruiter Dashboard", subtitle: "Talent Acquisition" },
  hr_head: { title: "HR Head Dashboard", subtitle: "Approvals & Market Intelligence" },
  hr_team: { title: "HR Team Dashboard", subtitle: "HR Rounds & Offer Management" },
  panel: { title: "Interview Panel", subtitle: "Interviews & Feedback" },
  requirement_owner: { title: "Requirement Owner", subtitle: "Requisitions & JD Management" },
  admin: { title: "Admin Console", subtitle: "Settings, Integrations & Governance" },
  candidate: { title: "Candidate Portal", subtitle: "Applications & Interviews" },
};

export default function AppLayout({ children }: { children: ReactNode }) {
  const { currentUser } = usePersona();
  const meta = roleDashboardMeta[currentUser.persona] || { title: "Dashboard", subtitle: "Portal" };

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 ml-64 overflow-x-hidden">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-md px-8 py-3">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {currentUser.name !== "User" ? `Welcome, ${currentUser.name}` : "Welcome"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {meta.title} · {meta.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search candidates, roles..."
                className="h-9 w-64 rounded-lg border border-border bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50"
              />
            </div>
            <NotificationDropdown />
          </div>
        </header>

        {/* Page content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
