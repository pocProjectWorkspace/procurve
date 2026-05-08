import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Target, TrendingUp } from "lucide-react";
import { recruiterCandidates, recruiterRequisitions } from "@/data/recruiterMockData";

const roleScores = recruiterRequisitions.map(r => {
  const candidates = recruiterCandidates.filter(c => c.role === r.title && c.stage !== "rejected");
  const avg = candidates.length ? Math.round(candidates.reduce((s, c) => s + c.aiScore, 0) / candidates.length) : 0;
  return { role: r.title, avg, count: candidates.length };
});

const sourceBreakdown = ["LinkedIn", "Indeed", "Referral", "Career Portal", "Naukri", "Bayt.com"].map(src => {
  const candidates = recruiterCandidates.filter(c => c.source === src && c.stage !== "rejected");
  const avg = candidates.length ? Math.round(candidates.reduce((s, c) => s + c.aiScore, 0) / candidates.length) : 0;
  return { source: src, avg, count: candidates.length };
}).sort((a, b) => b.avg - a.avg);

export default function RecruiterAnalytics() {
  const [searchParams] = useSearchParams();
  const defaultTab = searchParams.get("tab") || "match-score";

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-accent" />
        <h2 className="text-lg font-semibold text-foreground">Recruiter Analytics</h2>
      </div>

      <Tabs defaultValue={defaultTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="match-score">Match Score</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="sources">Sources</TabsTrigger>
        </TabsList>

        <TabsContent value="match-score" className="space-y-4">
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Avg Match Score by Role</h3>
            </div>
            <div className="space-y-3">
              {roleScores.map(r => (
                <div key={r.role} className="flex items-center gap-3">
                  <span className="w-48 text-xs text-muted-foreground truncate">{r.role}</span>
                  <div className="flex-1">
                    <Progress value={r.avg} className="h-2" />
                  </div>
                  <span className="w-12 text-xs font-bold text-foreground text-right">{r.avg}%</span>
                  <Badge variant="outline" className="text-[10px]">{r.count} candidates</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Improvement Suggestions</h3>
            </div>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>• Widen sourcing for low-score roles: try niche job boards or referrals</p>
              <p>• Consider adjusting must-have skill weights for roles below 70% average</p>
              <p>• Top source for high scores: <span className="text-accent font-medium">Referral</span> (avg 82%)</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="pipeline" className="space-y-4">
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Pipeline Distribution</h3>
            <p className="text-xs text-muted-foreground">Pipeline analytics coming soon.</p>
          </div>
        </TabsContent>

        <TabsContent value="sources" className="space-y-4">
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Top Sources by Match Score</h3>
            <div className="space-y-3">
              {sourceBreakdown.map(s => (
                <div key={s.source} className="flex items-center gap-3">
                  <span className="w-32 text-xs text-muted-foreground">{s.source}</span>
                  <div className="flex-1"><Progress value={s.avg} className="h-2" /></div>
                  <span className="w-12 text-xs font-bold text-foreground text-right">{s.avg}%</span>
                  <Badge variant="outline" className="text-[10px]">{s.count}</Badge>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
