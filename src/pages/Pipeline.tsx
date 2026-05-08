import { mockCandidates } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

const columns = [
  { key: "applied", label: "Applied" },
  { key: "screened", label: "AI Screened" },
  { key: "interview_1", label: "Interview 1" },
  { key: "interview_2", label: "Interview 2" },
  { key: "hr_round", label: "HR Round" },
  { key: "offer", label: "Offer" },
];

const tierColor: Record<string, string> = {
  platinum: "border-l-teal",
  gold: "border-l-gold",
  silver: "border-l-silver",
  unscored: "border-l-border",
};

export default function Pipeline() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Candidate Pipeline</h1>
          <p className="text-sm text-muted-foreground">Drag candidates between stages to update their status</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="h-4 w-4" />
          {mockCandidates.length} candidates
        </div>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {columns.map(col => {
          const candidates = mockCandidates.filter(c => c.stage === col.key);
          return (
            <div key={col.key} className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-semibold text-foreground">{col.label}</h3>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
                  {candidates.length}
                </span>
              </div>
              <div className="space-y-2 min-h-[200px]">
                {candidates.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={cn(
                      "rounded-lg border border-border bg-card p-3 shadow-card hover:shadow-elevated transition-shadow cursor-pointer border-l-[3px]",
                      tierColor[c.tier]
                    )}
                  >
                    <p className="text-xs font-semibold text-foreground">{c.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{c.role}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-bold text-foreground">{c.score}%</span>
                      <span className="text-[10px] text-muted-foreground">{c.source}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
