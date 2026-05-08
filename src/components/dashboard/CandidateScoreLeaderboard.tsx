import { mockCandidates } from "@/data/mockData";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatTierLabel, getTierColor } from "@/lib/formatters";

export default function CandidateScoreLeaderboard() {
  const sorted = [...mockCandidates].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <div className="rounded-[14px] border border-[hsl(224_20%_92%)] bg-card shadow-[0_8px_24px_rgba(16,24,40,0.08)]">
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <Trophy className="h-4 w-4 text-gold" />
        <h3 className="text-sm font-semibold font-heading text-foreground">Score Leaderboard</h3>
      </div>
      <div className="divide-y divide-border">
        {sorted.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 px-5 py-3 hover:bg-muted/50 transition-colors"
          >
            <span className="text-xs font-bold text-muted-foreground w-4">#{i + 1}</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {c.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
              <p className="text-[10px] text-muted-foreground">{c.role}</p>
            </div>
            <span className={cn("text-lg font-bold", getTierColor(c.tier))}>{c.score}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
