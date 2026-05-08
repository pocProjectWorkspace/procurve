import { motion } from "framer-motion";
import { FileText, ChevronRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const mockApplications = [
  {
    id: "APP-001",
    jobTitle: "Senior React Developer",
    department: "Engineering",
    stage: "interview_2",
    appliedAt: "Feb 11, 2026",
    lastUpdated: "Feb 16, 2026",
    stageHistory: [
      { stage: "Applied", date: "Feb 11", note: "Application received" },
      { stage: "AI Screened", date: "Feb 12", note: "Score: 94 — Excellent Match" },
      { stage: "Interview 1", date: "Feb 14", note: "Technical round completed" },
      { stage: "Interview 2", date: "Feb 20", note: "Scheduled — Technical Deep Dive" },
    ],
  },
];

const stageColors: Record<string, string> = {
  applied: "bg-muted text-muted-foreground",
  screened: "bg-primary/10 text-primary",
  interview_1: "bg-accent/15 text-accent",
  interview_2: "bg-accent/15 text-accent",
  hr_round: "bg-gold/15 text-gold",
  offer: "bg-teal/15 text-teal",
};

const stageLabels: Record<string, string> = {
  applied: "Applied",
  screened: "Screened",
  interview_1: "Interview 1",
  interview_2: "Interview 2",
  hr_round: "HR Round",
  offer: "Offer",
};

export default function CandidateApplications() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-xl font-bold text-foreground">My Applications</h1>

      {mockApplications.map((app) => (
        <div key={app.id} className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <div>
              <p className="text-base font-bold text-foreground">{app.jobTitle}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{app.department} · Applied {app.appliedAt}</p>
            </div>
            <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", stageColors[app.stage])}>
              {stageLabels[app.stage]}
            </span>
          </div>

          {/* Timeline */}
          <div className="p-5">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Application Timeline</h4>
            <div className="space-y-4">
              {app.stageHistory.map((s, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "h-3 w-3 rounded-full border-2",
                      i < app.stageHistory.length - 1 ? "bg-accent border-accent" : "bg-card border-accent"
                    )} />
                    {i < app.stageHistory.length - 1 && <div className="w-0.5 flex-1 bg-accent/30 mt-1" />}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium text-foreground">{s.stage}</p>
                    <p className="text-xs text-muted-foreground">{s.note}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-0.5 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {s.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
