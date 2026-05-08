import { motion } from "framer-motion";
import { Bell, FileText, Users, Video, CheckCircle2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  text: string;
  time: string;
  type: "info" | "action" | "success" | "warning";
}

const notifsByRole: Record<string, Notification[]> = {
  recruiter: [
    { id: "1", text: "Shortlist ready for Sr. React Developer — 5 candidates", time: "10 min ago", type: "action" },
    { id: "2", text: "Emily Zhang scored 94 — moved to Interview 2", time: "1h ago", type: "success" },
    { id: "3", text: "Missing info: 2 candidates need contact update", time: "2h ago", type: "warning" },
  ],
  hr_head: [
    { id: "1", text: "REQ-101: Senior Backend Engineer awaiting your approval", time: "10 min ago", type: "action" },
    { id: "2", text: "REQ-102: React Frontend Developer awaiting your approval", time: "30 min ago", type: "action" },
    { id: "3", text: "REQ-103: DevOps Engineer awaiting your approval", time: "1h ago", type: "action" },
    { id: "4", text: "REQ-104: QA Automation Lead awaiting your approval", time: "2h ago", type: "action" },
    { id: "5", text: "REQ-108: Business Development Rep awaiting your approval", time: "3h ago", type: "action" },
  ],
  requirement_owner: [
    { id: "1", text: "JD approved — AI sourcing started for UX Designer", time: "1h ago", type: "success" },
    { id: "2", text: "5 new candidates for Sr. React Developer", time: "3h ago", type: "info" },
  ],
  panel: [
    { id: "1", text: "Interview scheduled: Emily Zhang at 2:00 PM", time: "1h ago", type: "action" },
    { id: "2", text: "Scorecard submitted for Raj Patel", time: "Yesterday", type: "success" },
  ],
  hr_team: [
    { id: "1", text: "Final selection: Raj Patel — initiate HR round", time: "30 min ago", type: "action" },
    { id: "2", text: "Compensation benchmark updated for Engineering", time: "2h ago", type: "info" },
  ],
  admin: [
    { id: "1", text: "New user role request: Sarah Kim → Recruiter", time: "1h ago", type: "action" },
    { id: "2", text: "System audit log exported", time: "Yesterday", type: "info" },
  ],
};

const typeIcons = {
  info: Bell,
  action: AlertTriangle,
  success: CheckCircle2,
  warning: AlertTriangle,
};

const typeColors = {
  info: "text-muted-foreground",
  action: "text-accent",
  success: "text-accent",
  warning: "text-gold",
};

export default function NotificationsFeed({ role }: { role: string }) {
  const notifs = notifsByRole[role] || notifsByRole.recruiter;

  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
        </div>
      </div>
      <div className="divide-y divide-border">
        {notifs.map((n, i) => {
          const Icon = typeIcons[n.type];
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 px-5 py-3.5 hover:bg-muted/50 transition-colors"
            >
              <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", typeColors[n.type])} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{n.text}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
