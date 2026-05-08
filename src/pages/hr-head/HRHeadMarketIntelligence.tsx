import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, Search, Clock, Users, TrendingUp, DollarSign } from "lucide-react";
import { marketIntelligence } from "@/data/hrHeadMockData";

const availabilityColor: Record<string, string> = {
  high: "bg-accent/10 text-accent",
  medium: "bg-amber-500/10 text-amber-600",
  low: "bg-destructive/10 text-destructive",
};

export default function HRHeadMarketIntelligence() {
  const [search, setSearch] = useState("");
  const filtered = marketIntelligence.filter(m =>
    m.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Market Intelligence</h1>
          <p className="text-sm text-muted-foreground">Role insights, salary benchmarks, and talent availability</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search roles..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-9 w-64" />
        </div>
      </div>

      {/* Salary Benchmark Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Role</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Market Median (AED)</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">TTF (days)</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Availability</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Competitor Demand</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Rec. Rounds</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(mi => (
              <tr key={mi.role} className="border-b border-border hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 text-xs font-medium text-foreground">{mi.role}</td>
                <td className="px-4 py-3 text-xs text-foreground">{mi.marketMedianSalary.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{mi.expectedTimeToFill}</td>
                <td className="px-4 py-3"><Badge className={`text-[10px] ${availabilityColor[mi.talentAvailability]}`}>{mi.talentAvailability}</Badge></td>
                <td className="px-4 py-3"><Badge className={`text-[10px] ${availabilityColor[mi.competitorDemand === "high" ? "low" : mi.competitorDemand === "low" ? "high" : "medium"]}`}>{mi.competitorDemand}</Badge></td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{mi.recommendedRounds}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Trend Cards */}
      <div className="grid grid-cols-3 gap-4">
        {filtered.map(mi => (
          <div key={mi.role} className="rounded-xl border border-border bg-card shadow-card p-5 space-y-3">
            <p className="text-sm font-semibold text-foreground">{mi.role}</p>
            <div>
              <p className="text-[10px] text-muted-foreground mb-1.5">Trending Skills</p>
              <div className="flex flex-wrap gap-1">
                {mi.trendingSkills.map(s => (
                  <span key={s} className="text-[9px] bg-muted rounded px-1.5 py-0.5 text-muted-foreground">{s}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="flex items-center gap-1.5">
                <DollarSign className="h-3 w-3 text-accent" />
                <span className="text-muted-foreground">AED {mi.marketMedianSalary.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-accent" />
                <span className="text-muted-foreground">{mi.expectedTimeToFill} days TTF</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
