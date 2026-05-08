import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import {
  FileText, Users, Activity, Clock, Bell, ArrowRight, Shield, Eye,
  Scale, Cog, BookOpen, Brain, Globe, CheckCircle2, Settings
} from "lucide-react";
import {
  dashboardStats, initialTasks, initialNotifications, pipelineCandidates,
} from "@/data/adminMock/dashboard";

const quickActions = [
  { label: "Users & Roles", icon: Shield, path: "/app/admin/users" },
  { label: "Workflows", icon: Activity, path: "/app/admin/workflows" },
  { label: "Audit Logs", icon: Eye, path: "/app/admin/audit" },
  { label: "AI Settings", icon: Brain, path: "/app/admin/ai-settings" },
  { label: "Global Settings", icon: Cog, path: "/app/admin/settings" },
  { label: "Integrations", icon: Globe, path: "/app/admin/integrations" },
  { label: "Bias Shield", icon: Scale, path: "/app/admin/thresholds" },
  { label: "System Setup", icon: Settings, path: "/app/admin/system-setup" },
];

const severityColor: Record<string, string> = {
  info: "bg-muted text-muted-foreground",
  warn: "bg-amber-500/10 text-amber-600",
  critical: "bg-destructive/10 text-destructive",
};

const stageColor: Record<string, string> = {
  Applied: "bg-muted text-muted-foreground",
  Screened: "bg-primary/10 text-primary",
  "Interview 1": "bg-accent/10 text-accent-foreground",
  "Interview 2": "bg-accent/10 text-accent-foreground",
  Offer: "bg-green-500/10 text-green-600",
  Rejected: "bg-destructive/10 text-destructive",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(initialTasks);
  const [notifications, setNotifications] = useState(initialNotifications);

  const statCards = [
    { label: "Open Requisitions", value: dashboardStats.openRequisitions, icon: FileText, color: "text-primary" },
    { label: "Active Users", value: dashboardStats.activeUsers, icon: Users, color: "text-accent" },
    { label: "Active Workflows", value: dashboardStats.activeWorkflows, icon: Activity, color: "text-primary" },
    { label: "Audit Events (7d)", value: dashboardStats.auditEvents7d, icon: Clock, color: "text-amber-500" },
  ];

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
    const task = tasks.find((t) => t.id === id);
    toast({ title: task?.done ? "Task reopened" : "Task completed ✓" });
  }

  function markNotificationRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    toast({ title: "Notification marked as read" });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">System overview and administration</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {statCards.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <s.icon className={`h-5 w-5 ${s.color}`} />
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left column */}
        <div className="col-span-2 space-y-6">
          {/* Tasks Due Today */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold text-foreground">Tasks Due Today</h3>
                <Badge variant="outline" className="ml-auto text-[10px]">{tasks.filter((t) => !t.done).length} pending</Badge>
              </div>
              <div className="space-y-2">
                {tasks.map((t) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                    <Checkbox checked={t.done} onCheckedChange={() => toggleTask(t.id)} />
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${t.done ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</p>
                    </div>
                    <Badge variant="outline" className={`text-[10px] capitalize ${
                      t.priority === "high" ? "border-destructive/50 text-destructive" :
                      t.priority === "medium" ? "border-amber-500/50 text-amber-600" :
                      "border-border text-muted-foreground"
                    }`}>{t.priority}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Generation Placeholder */}
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-semibold text-foreground mb-2">Future Enhancement: AI Report Scheduler</h3>
              <p className="text-xs text-muted-foreground">
                AI-driven scheduler triggers agents to generate reports and submit as defined.
                This feature is under development and will be available in a future release.
              </p>
              <Badge variant="secondary" className="mt-3 text-[10px]">Coming Soon</Badge>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="grid grid-cols-4 gap-2">
                {quickActions.map((a) => (
                  <button
                    key={a.path}
                    onClick={() => navigate(a.path)}
                    className="flex flex-col items-center gap-2 rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors text-center"
                  >
                    <a.icon className="h-5 w-5 text-primary" />
                    <span className="text-xs font-medium text-foreground">{a.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Notifications */}
        <div>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-accent" />
                  <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
                </div>
                <Badge variant="outline" className="text-[10px]">{notifications.filter((n) => !n.read).length} unread</Badge>
              </div>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-lg border p-3 cursor-pointer transition-colors ${n.read ? "opacity-50" : "hover:bg-muted/50"}`}
                    onClick={() => !n.read && markNotificationRead(n.id)}
                  >
                    <div className="flex items-center gap-2">
                      <Badge className={`text-[9px] px-1.5 ${severityColor[n.severity]}`}>{n.severity}</Badge>
                      <span className="text-xs font-medium text-foreground flex-1">{n.title}</span>
                      {!n.read && <div className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">{n.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
