import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const stages = [
  { key: "applied", label: "Applied", date: "Feb 11" },
  { key: "screened", label: "AI Screened", date: "Feb 12" },
  { key: "interview_1", label: "Interview 1", date: "Feb 14" },
  { key: "interview_2", label: "Interview 2", date: "Scheduled" },
  { key: "hr_round", label: "HR Round", date: "" },
  { key: "offer", label: "Offer", date: "" },
];

interface Props {
  currentStage: string;
}

export default function ApplicationTracker({ currentStage }: Props) {
  const currentIndex = stages.findIndex(s => s.key === currentStage);

  return (
    <div className="rounded-xl border border-border bg-card shadow-card p-6">
      <h3 className="text-sm font-semibold text-foreground mb-6">Your Hiring Journey</h3>
      <div className="flex items-start justify-between relative">
        {/* Connecting line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-border z-0" />
        <div
          className="absolute top-4 left-0 h-0.5 bg-accent z-0 transition-all duration-500"
          style={{ width: `${(currentIndex / (stages.length - 1)) * 100}%` }}
        />

        {stages.map((stage, i) => {
          const isComplete = i < currentIndex;
          const isCurrent = i === currentIndex;
          const isFuture = i > currentIndex;

          return (
            <motion.div
              key={stage.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col items-center relative z-10 flex-1"
            >
              <div className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all",
                isComplete && "bg-accent border-accent",
                isCurrent && "bg-card border-accent animate-pulse-teal",
                isFuture && "bg-card border-border"
              )}>
                {isComplete && <CheckCircle2 className="h-4 w-4 text-accent-foreground" />}
                {isCurrent && <Clock className="h-4 w-4 text-accent" />}
                {isFuture && <Circle className="h-4 w-4 text-muted-foreground/30" />}
              </div>
              <p className={cn(
                "mt-2 text-[11px] font-medium text-center",
                isCurrent ? "text-accent" : isComplete ? "text-foreground" : "text-muted-foreground"
              )}>
                {stage.label}
              </p>
              {stage.date && (
                <p className="text-[10px] text-muted-foreground">{stage.date}</p>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
