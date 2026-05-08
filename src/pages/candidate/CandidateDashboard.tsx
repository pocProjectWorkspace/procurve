import { motion } from "framer-motion";
import ApplicationTracker from "@/components/candidate/ApplicationTracker";
import { Calendar, Video, FileText, Bot, CheckCircle2, Circle, Clock, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
const tasks = [
  { id: "1", label: "Upload ID proof document", done: false, link: "/candidate/documents" },
  { id: "2", label: "Confirm interview slot", done: true, link: "/candidate/interviews" },
  { id: "3", label: "Complete pre-interview questionnaire", done: false, link: "/candidate/ai-coach" },
];

const notifications = [
  { id: "1", text: "Interview Round 2 scheduled for Feb 20, 2:00 PM", time: "1h ago" },
  { id: "2", text: "Your application for Sr. React Developer advanced to Round 2", time: "2h ago" },
];

export default function CandidateDashboardPage() {
  const { user, profile } = useAuth();
  const displayName = profile?.name?.split(" ")[0] || user?.user_metadata?.full_name || user?.user_metadata?.name || "Candidate";

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Welcome, {displayName}</h1>
      {/* Stage tracker */}
      <ApplicationTracker currentStage="interview_2" />

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {/* Upcoming interview */}
          <div className="rounded-xl border border-border bg-card shadow-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Video className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Upcoming Interview</h3>
            </div>
            <div className="space-y-2">
              <p className="text-lg font-bold text-foreground">Senior React Developer</p>
              <p className="text-sm text-muted-foreground">Round 2 · Technical Deep Dive</p>
              <p className="text-sm text-accent font-medium">Feb 20, 2026 · 2:00 PM IST</p>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Video Interview · 60 minutes</span>
              </div>
              <div className="mt-4 flex gap-3">
                <button disabled className="rounded-lg bg-muted px-4 py-2 text-sm font-semibold text-muted-foreground cursor-not-allowed" title="Join opens 10 minutes before start">
                  Join Interview Room
                </button>
                <Link to="/candidate/ai-coach" className="rounded-lg border border-accent bg-accent/10 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/20 transition">
                  Prepare with AI Coach
                </Link>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">Join button opens 10 minutes before scheduled start</p>
            </div>
          </div>

          {/* Tasks checklist */}
          <div className="rounded-xl border border-border bg-card shadow-card p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Tasks Checklist</h3>
            <div className="space-y-3">
              {tasks.map(t => (
                <Link key={t.id} to={t.link} className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted/50 transition-colors">
                  {t.done ? <CheckCircle2 className="h-5 w-5 text-accent" /> : <Circle className="h-5 w-5 text-muted-foreground/30" />}
                  <span className={t.done ? "text-sm text-muted-foreground line-through" : "text-sm text-foreground"}>{t.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* AI Coach card */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Bot className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">AI Interview Coach</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Practice questions, review feedback, and prepare for your next round.</p>
            <Link to="/candidate/ai-coach" className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground hover:brightness-110 transition">
              <Bot className="h-3.5 w-3.5" /> Start Coaching
            </Link>
          </div>

          {/* Notifications */}
          <div className="rounded-xl border border-border bg-card shadow-card">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Bell className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Recent Updates</h3>
            </div>
            <div className="divide-y divide-border">
              {notifications.map(n => (
                <div key={n.id} className="px-5 py-3">
                  <p className="text-sm text-foreground">{n.text}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-card shadow-card p-4 text-center">
              <p className="text-2xl font-bold text-accent">1</p>
              <p className="text-[10px] text-muted-foreground mt-1">Active Application</p>
            </div>
            <div className="rounded-xl border border-border bg-card shadow-card p-4 text-center">
              <p className="text-2xl font-bold text-foreground">2</p>
              <p className="text-[10px] text-muted-foreground mt-1">Interviews Done</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
