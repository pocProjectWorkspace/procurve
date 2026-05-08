import { motion } from "framer-motion";
import { Bell, CheckCircle2, AlertTriangle, Info, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "action" | "success";
  read: boolean;
  time: string;
  actionLink?: string;
}

const initialNotifs: Notification[] = [
  { id: "1", title: "Interview Scheduled", message: "Round 2 Technical Deep Dive — Feb 20, 2:00 PM IST", type: "action", read: false, time: "1h ago", actionLink: "/candidate/interviews" },
  { id: "2", title: "Application Advanced", message: "Your application for Sr. React Developer moved to Interview 2", type: "success", read: false, time: "2h ago" },
  { id: "3", title: "Document Reminder", message: "Please upload your ID proof before your next interview", type: "action", read: false, time: "1d ago", actionLink: "/candidate/documents" },
  { id: "4", title: "Welcome to HireOps AI", message: "Your account has been verified. Explore open positions!", type: "info", read: true, time: "3d ago" },
];

const typeIcons = { info: Info, action: AlertTriangle, success: CheckCircle2 };
const typeColors = { info: "text-primary", action: "text-accent", success: "text-accent" };

export default function CandidateNotifications() {
  const [notifs, setNotifs] = useState(initialNotifs);

  function markRead(id: string) {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }

  function markAllRead() {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  }

  const unread = notifs.filter(n => !n.read).length;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-foreground">Notifications</h1>
          {unread > 0 && (
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-accent-foreground">{unread} new</span>
          )}
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-xs text-accent hover:underline">
            <Check className="h-3 w-3" /> Mark all read
          </button>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card divide-y divide-border">
        {notifs.map(n => {
          const Icon = typeIcons[n.type];
          return (
            <div key={n.id}
              onClick={() => markRead(n.id)}
              className={cn("flex gap-4 p-5 cursor-pointer transition-colors hover:bg-muted/30", !n.read && "bg-accent/5")}>
              <div className="mt-0.5">
                <Icon className={cn("h-4 w-4", typeColors[n.type])} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={cn("text-sm font-medium", n.read ? "text-muted-foreground" : "text-foreground")}>{n.title}</p>
                  {!n.read && <div className="h-2 w-2 rounded-full bg-accent" />}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
