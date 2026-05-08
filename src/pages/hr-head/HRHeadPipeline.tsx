import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3 } from "lucide-react";
import { pipelineHealth, hrRequisitions } from "@/data/hrHeadMockData";

const stageKeys = ["applied", "screening", "interview1", "interview2", "hrRound", "offer"] as const;
const stageLabels: Record<string, string> = {
  applied: "Applied",
  screening: "Screening",
  interview1: "Round 1",
  interview2: "Round 2",
  hrRound: "HR Round",
  offer: "Offer",
};

export default function HRHeadPipeline() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeStage = searchParams.get("stage") || "applied";

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Pipeline by Stage</h1>
        <p className="text-sm text-muted-foreground">Candidate breakdown per requisition at each hiring stage</p>
      </div>

      <div className="flex gap-2">
        {stageKeys.map(s => (
          <Button key={s} size="sm" variant={activeStage === s ? "default" : "outline"} onClick={() => setSearchParams({ stage: s })} className="text-xs h-8">
            {stageLabels[s]}
          </Button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Req ID</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Role</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Department</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Candidates at {stageLabels[activeStage]}</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Total Applied</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Conversion</th>
            </tr>
          </thead>
          <tbody>
            {pipelineHealth.map(p => {
              const req = hrRequisitions.find(r => r.id === p.reqId);
              if (!req) return null;
              const count = p[activeStage as keyof typeof p] as number;
              const conv = p.applied > 0 ? Math.round((count / p.applied) * 100) : 0;
              return (
                <tr key={p.reqId} className="border-b border-border hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 text-xs font-medium text-foreground">{p.reqId}</td>
                  <td className="px-4 py-3 text-xs text-foreground">{req.title}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{req.department}</td>
                  <td className="px-4 py-3 text-xs font-medium text-accent">{count}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{p.applied}</td>
                  <td className="px-4 py-3">
                    <Badge className={`text-[10px] ${conv > 50 ? "bg-accent/10 text-accent" : conv > 20 ? "bg-amber-500/10 text-amber-600" : "bg-destructive/10 text-destructive"}`}>
                      {conv}%
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
