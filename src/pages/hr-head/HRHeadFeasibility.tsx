import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { TrendingUp, Sparkles, AlertTriangle, ArrowUpRight } from "lucide-react";
import { hrRequisitions, feasibilityData } from "@/data/hrHeadMockData";

const difficultyColor: Record<string, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-amber-500/10 text-amber-600",
  low: "bg-accent/10 text-accent",
};

export default function HRHeadFeasibility() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Feasibility Reports</h1>
        <p className="text-sm text-muted-foreground">AI-powered assessment of each requisition against market data</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {feasibilityData.map(f => {
          const req = hrRequisitions.find(r => r.id === f.reqId);
          if (!req) return null;
          return (
            <div key={f.reqId} className="rounded-xl border border-border bg-card shadow-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">{req.title}</p>
                  <p className="text-xs text-muted-foreground">{req.id} · {req.department}</p>
                </div>
                <Badge className={`text-[10px] ${difficultyColor[f.difficultyToHire]}`}>
                  {f.difficultyToHire} difficulty
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-muted-foreground">Skills vs Designation Fit</span>
                  <Progress value={f.skillsFitScore} className="h-2 mt-1" />
                  <span className="text-xs font-medium text-foreground">{f.skillsFitScore}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground">Experience vs Compensation Fit</span>
                  <Progress value={f.expCompFitScore} className="h-2 mt-1" />
                  <span className="text-xs font-medium text-foreground">{f.expCompFitScore}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Market Median: <span className="text-foreground font-medium">AED {f.marketMedianSalary.toLocaleString()}</span></span>
                <span className="text-muted-foreground">Budget: <span className="text-foreground font-medium">AED {req.budgetMin.toLocaleString()} – {req.budgetMax.toLocaleString()}</span></span>
              </div>

              {f.recommendedSalaryAdjustment > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <ArrowUpRight className="h-3 w-3 text-amber-500" />
                  <span className="text-amber-600">Recommended salary increase: +{f.recommendedSalaryAdjustment}%</span>
                </div>
              )}

              <div className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5 mb-1">
                  <Sparkles className="h-3 w-3 text-accent" />
                  <span className="text-foreground font-medium">AI Recommendation</span>
                </div>
                {f.aiRecommendation}
              </div>

              <p className="text-[10px] text-muted-foreground">{f.locationImpact}</p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
