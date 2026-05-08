import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const stages = ["Applied", "AI Screened", "Interview 1", "Interview 2", "HR Round", "Offer"];
const funnelData = [156, 44, 18, 10, 5, 3];

export default function SourcingFunnel() {
  const maxVal = funnelData[0];
  return (
    <div className="rounded-xl border border-border bg-card shadow-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-4 w-4 text-accent" />
        <h3 className="text-sm font-semibold text-foreground">AI Sourcing Funnel</h3>
      </div>
      <div className="space-y-3">
        {stages.map((stage, i) => (
          <div key={stage} className="flex items-center gap-3">
            <span className="w-24 text-xs text-muted-foreground text-right">{stage}</span>
            <div className="flex-1 h-7 rounded-md bg-muted/50 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(funnelData[i] / maxVal) * 100}%` }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="h-full rounded-md bg-gradient-to-r from-primary to-accent flex items-center justify-end pr-2"
              >
                <span className="text-[10px] font-bold text-primary-foreground">{funnelData[i]}</span>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
