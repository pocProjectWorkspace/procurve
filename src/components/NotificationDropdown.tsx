import { useState } from "react";
import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  { id: "1", title: "Requisition Approved", message: "REQ-101 Senior Backend Engineer approved by HR Head", timestamp: "2 min ago", read: false },
  { id: "2", title: "Interview Scheduled", message: "Round 2 for Emily Zhang on Feb 20", timestamp: "15 min ago", read: false },
  { id: "3", title: "Candidate Applied", message: "New application for DevOps Engineer role", timestamp: "1 hr ago", read: false },
  { id: "4", title: "Offer Accepted", message: "Arjun Mehta accepted offer for Backend Engineer", timestamp: "2 hrs ago", read: true },
  { id: "5", title: "AI Alert", message: "Low shortlist quality for Sales Manager role", timestamp: "3 hrs ago", read: false },
  { id: "6", title: "Panel Feedback", message: "Scorecard submitted for Raj Patel Round 3", timestamp: "4 hrs ago", read: true },
  { id: "7", title: "Budget Review", message: "Budget override requested for Product Manager", timestamp: "5 hrs ago", read: true },
  { id: "8", title: "Escalation", message: "UX Designer requisition pending >5 days", timestamp: "6 hrs ago", read: false },
  { id: "9", title: "Workflow Complete", message: "CV Parser pipeline completed successfully", timestamp: "8 hrs ago", read: true },
  { id: "10", title: "Compliance", message: "Data retention policy review due in 14 days", timestamp: "1 day ago", read: true },
];

export default function NotificationDropdown() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground border-2 border-card">
              {unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <span className="text-sm font-semibold text-foreground">Notifications</span>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-[10px] text-accent hover:underline">
              Mark all read
            </button>
          )}
        </div>
        <div className="max-h-[400px] overflow-y-auto divide-y divide-border">
          {notifications.map(n => (
            <div
              key={n.id}
              className={`px-4 py-3 cursor-pointer hover:bg-muted/50 transition-colors ${n.read ? "opacity-60" : ""}`}
              onClick={() => markRead(n.id)}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-foreground flex-1">{n.title}</span>
                {!n.read && <div className="h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">{n.message}</p>
              <p className="text-[10px] text-muted-foreground/70 mt-1">{n.timestamp}</p>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
