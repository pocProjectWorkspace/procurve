import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import StatCard from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Clock, CheckCircle2, TrendingUp, BarChart3, Users,
  Download, AlertTriangle, XCircle
} from "lucide-react";
import { kpiSummary, pipelineHealth, hrRequisitions } from "@/data/hrHeadMockData";

// Compute conversion rates
const totals = pipelineHealth.reduce(
  (acc, p) => ({
    applied: acc.applied + p.applied,
    screening: acc.screening + p.screening,
    interview1: acc.interview1 + p.interview1,
    interview2: acc.interview2 + p.interview2,
    hrRound: acc.hrRound + p.hrRound,
    offer: acc.offer + p.offer,
  }),
  { applied: 0, screening: 0, interview1: 0, interview2: 0, hrRound: 0, offer: 0 }
);

const conversionStages = [
  { from: "Applied", to: "Screening", rate: Math.round((totals.screening / totals.applied) * 100) },
  { from: "Screening", to: "Round 1", rate: Math.round((totals.interview1 / totals.screening) * 100) },
  { from: "Round 1", to: "Round 2", rate: Math.round((totals.interview2 / totals.interview1) * 100) },
  { from: "Round 2", to: "HR Round", rate: Math.round((totals.hrRound / totals.interview2) * 100) },
  { from: "HR Round", to: "Offer", rate: Math.round((totals.offer / totals.hrRound) * 100) },
];

// Department breakdown
const deptGroups = hrRequisitions.reduce<Record<string, number>>((acc, r) => {
  acc[r.department] = (acc[r.department] || 0) + 1;
  return acc;
}, {});

// Time to Hire mock data
const timeToHireByDept = [
  { dept: "Engineering", avg: 32, trend: "+2" },
  { dept: "Sales", avg: 24, trend: "-3" },
  { dept: "Product", avg: 38, trend: "+5" },
  { dept: "Human Resources", avg: 18, trend: "-1" },
  { dept: "Finance", avg: 20, trend: "0" },
];

const timeToHireMonthly = [
  { month: "Sep 2025", days: 34 },
  { month: "Oct 2025", days: 31 },
  { month: "Nov 2025", days: 29 },
  { month: "Dec 2025", days: 30 },
  { month: "Jan 2026", days: 27 },
  { month: "Feb 2026", days: 28 },
];

const delayBreakdown = [
  { source: "Approval Delay", days: 5, pct: 18 },
  { source: "Scheduling Delay", days: 4, pct: 14 },
  { source: "HR Round Delay", days: 3, pct: 11 },
  { source: "Offer Negotiation", days: 3, pct: 11 },
  { source: "Notice Period", days: 8, pct: 29 },
  { source: "Other", days: 5, pct: 18 },
];

// Offer analytics mock
const offerStats = {
  sent: 18, accepted: 15, declined: 3, pending: 2,
};

const declineReasons = [
  { reason: "Better counter-offer from current employer", count: 1 },
  { reason: "Salary below expectations", count: 1 },
  { reason: "Relocation concerns", count: 1 },
];

const offerBandTrend = [
  { month: "Nov 2025", sent: 4, accepted: 3 },
  { month: "Dec 2025", sent: 5, accepted: 4 },
  { month: "Jan 2026", sent: 5, accepted: 5 },
  { month: "Feb 2026", sent: 4, accepted: 3 },
];

const tabs = [
  { key: "overview", label: "Overview" },
  { key: "time-to-hire", label: "Time to Hire" },
  { key: "offers", label: "Offers" },
];

export default function HRHeadAnalytics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Executive Analytics</h1>
          <p className="text-sm text-muted-foreground">Key performance indicators and hiring efficiency</p>
        </div>
        <Button variant="outline" size="sm" className="text-xs h-8">
          <Download className="h-3 w-3 mr-1" /> Export Report
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {tabs.map(t => (
          <Button key={t.key} size="sm" variant={activeTab === t.key ? "default" : "outline"} onClick={() => setSearchParams({ tab: t.key })} className="text-xs h-8">
            {t.label}
          </Button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Avg. Time to Hire" value={`${kpiSummary.avgTimeToHire} days`} icon={Clock} trend="-2 days" trendUp />
        <StatCard label="Offer Acceptance Rate" value={`${kpiSummary.offerAcceptanceRate}%`} icon={CheckCircle2} accent />
        <StatCard label="Cost per Hire" value={`AED ${kpiSummary.costPerHire.toLocaleString()}`} icon={TrendingUp} href="/app/hr-head/analytics/cost-per-hire" />
        <StatCard label="Pipeline Conversion" value={`${Math.round((totals.offer / totals.applied) * 100)}%`} icon={TrendingUp} />
      </div>

      {/* ─── OVERVIEW TAB ─── */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {/* Conversion Rates */}
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold text-foreground">Stage Conversion Rates</h3>
              </div>
              <div className="space-y-3">
                {conversionStages.map(cs => (
                  <div key={cs.from} className="flex items-center gap-3">
                    <span className="w-32 text-xs text-muted-foreground text-right">{cs.from} → {cs.to}</span>
                    <div className="flex-1"><Progress value={cs.rate} className="h-3" /></div>
                    <span className="w-10 text-xs font-medium text-foreground text-right">{cs.rate}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                <span className="text-muted-foreground">Lowest conversion at <span className="text-foreground font-medium">Screening → Round 1</span></span>
              </div>
            </div>

            {/* Recruiter Efficiency */}
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold text-foreground">Recruiter Efficiency</h3>
              </div>
              <div className="space-y-2">
                {[
                  { name: "Fatima Al-Hassan", requisitions: 4, filled: 3, avgDays: 22 },
                  { name: "Priya Sharma", requisitions: 3, filled: 2, avgDays: 26 },
                  { name: "Omar Hassan", requisitions: 3, filled: 2, avgDays: 31 },
                  { name: "David Brown", requisitions: 2, filled: 1, avgDays: 35 },
                ].map(r => (
                  <div key={r.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">{r.name}</p>
                      <p className="text-[10px] text-muted-foreground">{r.requisitions} requisitions · {r.filled} filled</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{r.avgDays}d avg</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Requisitions by Department</h3>
              <div className="space-y-2">
                {Object.entries(deptGroups).map(([dept, count]) => (
                  <div key={dept} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{dept}</span>
                    <span className="text-foreground font-medium">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Diversity Metrics</h3>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between"><span>Gender Ratio (M/F)</span><span className="text-foreground font-medium">62/38</span></div>
                <div className="flex justify-between"><span>Nationality Mix</span><span className="text-foreground font-medium">12 countries</span></div>
                <div className="flex justify-between"><span>Bias Shield Status</span><Badge className="bg-accent/10 text-accent text-[10px]">ON</Badge></div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Monthly Hiring</h3>
              <div className="space-y-2 text-xs text-muted-foreground">
                {[
                  { month: "Dec 2025", hires: 3 },
                  { month: "Jan 2026", hires: 4 },
                  { month: "Feb 2026", hires: 5 },
                ].map(m => (
                  <div key={m.month} className="flex items-center gap-3">
                    <span className="w-20">{m.month}</span>
                    <div className="flex-1 h-4 rounded bg-muted/50">
                      <div className="h-full rounded bg-accent/60" style={{ width: `${(m.hires / 6) * 100}%` }} />
                    </div>
                    <span className="text-foreground font-medium">{m.hires}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TIME TO HIRE TAB ─── */}
      {activeTab === "time-to-hire" && (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {/* Monthly trend */}
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Time-to-Hire Trend</h3>
              <div className="space-y-2">
                {timeToHireMonthly.map(m => (
                  <div key={m.month} className="flex items-center gap-3">
                    <span className="w-20 text-xs text-muted-foreground">{m.month}</span>
                    <div className="flex-1 h-6 rounded bg-muted/30 overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${(m.days / 40) * 100}%` }} transition={{ duration: 0.5 }} className="h-full rounded bg-primary/70" />
                    </div>
                    <span className="w-16 text-xs font-medium text-foreground text-right">{m.days} days</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delay breakdown */}
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Top Delays</h3>
              <div className="space-y-3">
                {delayBreakdown.map(d => (
                  <div key={d.source} className="flex items-center gap-3">
                    <span className="w-40 text-xs text-muted-foreground">{d.source}</span>
                    <div className="flex-1"><Progress value={d.pct} className="h-3" /></div>
                    <span className="w-20 text-xs font-medium text-foreground text-right">{d.days}d ({d.pct}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Department Avg</h3>
              <div className="space-y-2">
                {timeToHireByDept.map(d => (
                  <div key={d.dept} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{d.dept}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-foreground font-medium">{d.avg}d</span>
                      <span className={`text-[10px] ${d.trend.startsWith("-") ? "text-accent" : d.trend === "0" ? "text-muted-foreground" : "text-destructive"}`}>{d.trend}d</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── OFFERS TAB ─── */}
      {activeTab === "offers" && (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {/* Offer funnel */}
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Offer Funnel</h3>
              <div className="grid grid-cols-4 gap-4 text-center">
                {[
                  { label: "Sent", value: offerStats.sent, color: "text-foreground" },
                  { label: "Accepted", value: offerStats.accepted, color: "text-accent" },
                  { label: "Declined", value: offerStats.declined, color: "text-destructive" },
                  { label: "Pending", value: offerStats.pending, color: "text-amber-600" },
                ].map(s => (
                  <div key={s.label} className="rounded-lg border border-border p-4">
                    <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly trend */}
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Offer Trend (Sent vs Accepted)</h3>
              <div className="space-y-3">
                {offerBandTrend.map(m => (
                  <div key={m.month} className="space-y-1">
                    <span className="text-xs text-muted-foreground">{m.month}</span>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-4 rounded bg-muted/30 overflow-hidden">
                        <div className="h-full rounded bg-primary/50" style={{ width: `${(m.sent / 6) * 100}%` }} />
                      </div>
                      <span className="text-[10px] text-muted-foreground w-12">Sent: {m.sent}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-4 rounded bg-muted/30 overflow-hidden">
                        <div className="h-full rounded bg-accent/60" style={{ width: `${(m.accepted / 6) * 100}%` }} />
                      </div>
                      <span className="text-[10px] text-accent w-12">Acc: {m.accepted}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Decline Reasons</h3>
              <div className="space-y-2">
                {declineReasons.map(d => (
                  <div key={d.reason} className="flex items-start gap-2 text-xs">
                    <XCircle className="h-3 w-3 mt-0.5 text-destructive flex-shrink-0" />
                    <div>
                      <span className="text-foreground">{d.reason}</span>
                      <span className="text-muted-foreground ml-1">({d.count})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card shadow-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Acceptance Rate</h3>
              <div className="text-center py-4">
                <p className="text-3xl font-bold text-accent">{kpiSummary.offerAcceptanceRate}%</p>
                <p className="text-xs text-muted-foreground mt-1">{offerStats.accepted} of {offerStats.sent} offers accepted</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
