import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import StatCard from "@/components/dashboard/StatCard";
import {
  ClipboardCheck, TrendingUp, Brain, BarChart3, Shield, Clock,
  CheckCircle2, XCircle, CornerDownLeft, Sparkles, AlertTriangle,
  Users, FileText, Calendar, ArrowRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  hrRequisitions, feasibilityData, marketIntelligence,
  pipelineHealth, hrHeadTasks, riskFlags, kpiSummary, complianceData,
} from "@/data/hrHeadMockData";

const priorityColor: Record<string, string> = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  low: "bg-muted text-muted-foreground border-border",
};

const difficultyColor: Record<string, string> = {
  high: "text-destructive",
  medium: "text-amber-600",
  low: "text-accent",
};

// Aggregate pipeline data
const totalPipeline = pipelineHealth.reduce(
  (acc, p) => ({
    applied: acc.applied + p.applied,
    screening: acc.screening + p.screening,
    interview1: acc.interview1 + p.interview1,
    interview2: acc.interview2 + p.interview2,
    hrRound: acc.hrRound + p.hrRound,
    offer: acc.offer + p.offer,
    rejected: acc.rejected + p.rejected,
  }),
  { applied: 0, screening: 0, interview1: 0, interview2: 0, hrRound: 0, offer: 0, rejected: 0 }
);

const funnelStages = [
  { label: "Applied", value: totalPipeline.applied, stageKey: "applied" },
  { label: "Screening", value: totalPipeline.screening, stageKey: "screening" },
  { label: "Round 1", value: totalPipeline.interview1, stageKey: "interview1" },
  { label: "Round 2", value: totalPipeline.interview2, stageKey: "interview2" },
  { label: "HR Round", value: totalPipeline.hrRound, stageKey: "hrRound" },
  { label: "Offer", value: totalPipeline.offer, stageKey: "offer" },
];

const pendingReqs = hrRequisitions.filter(r => r.status === "pending_approval");
const topFeasibility = feasibilityData.filter(f => pendingReqs.some(r => r.id === f.reqId));

export default function HRHeadDashboard() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Pending Approvals" value={kpiSummary.pendingApprovals} icon={ClipboardCheck} accent href="/app/hr-head/approvals?status=pending" />
        <StatCard label="Avg. Time to Hire" value={`${kpiSummary.avgTimeToHire} days`} icon={Clock} trend="-2 days vs last month" trendUp href="/app/hr-head/analytics?tab=time-to-hire" />
        <StatCard label="Offer Acceptance" value={`${kpiSummary.offerAcceptanceRate}%`} icon={CheckCircle2} href="/app/hr-head/analytics?tab=offers" />
        <StatCard label="Cost per Hire" value={`AED ${kpiSummary.costPerHire.toLocaleString()}`} icon={FileText} href="/app/hr-head/analytics/cost-per-hire" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column (2/3) */}
        <div className="col-span-2 space-y-6">

          {/* D. Pipeline Health Funnel */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Hiring Pipeline Health</h3>
              <span className="text-[10px] text-muted-foreground ml-auto">{kpiSummary.totalCandidatesInPipeline} total candidates</span>
            </div>
            <div className="space-y-3">
              {funnelStages.map((s, i) => (
                <div
                  key={s.label}
                  className="flex items-center gap-3 cursor-pointer hover:bg-muted/30 rounded-md px-1 -mx-1 transition-colors"
                  onClick={() => navigate(`/app/hr-head/pipeline?stage=${s.stageKey}`)}
                >
                  <span className="w-20 text-xs text-muted-foreground text-right">{s.label}</span>
                  <div className="flex-1 h-7 rounded-md bg-muted/50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(s.value / funnelStages[0].value) * 100}%` }}
                      transition={{ duration: 0.6, delay: i * 0.08 }}
                      className="h-full rounded-md bg-gradient-to-r from-primary to-accent flex items-center justify-end pr-2"
                    >
                      <span className="text-[10px] font-bold text-primary-foreground">{s.value}</span>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-muted-foreground">Bottleneck at <span className="text-foreground font-medium">{kpiSummary.bottleneckStage}</span> — high drop-off rate</span>
            </div>
          </div>

          {/* A. Approvals Pending */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold text-foreground">Approvals Pending</h3>
                <Badge variant="secondary" className="text-[10px]">{pendingReqs.length}</Badge>
              </div>
              <a href="/app/hr-head/approvals" className="text-xs text-accent hover:underline flex items-center gap-1">
                View All <ArrowRight className="h-3 w-3" />
              </a>
            </div>
            <div className="space-y-3">
              {pendingReqs.map(req => (
                <div key={req.id} className="rounded-lg border border-border p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{req.title}</p>
                      <p className="text-xs text-muted-foreground">{req.department} · {req.headcount} headcount · Requested by {req.requestedBy}</p>
                    </div>
                    <Badge className={`text-[10px] ${priorityColor[req.priority]}`}>{req.priority}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>AED {req.budgetMin.toLocaleString()} – {req.budgetMax.toLocaleString()}</span>
                    <span>Join by {req.requestedJoinDate}</span>
                    <span>{req.roundsRequested} rounds</span>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <Button size="sm" className="h-7 text-xs bg-accent hover:bg-accent/90 text-accent-foreground">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      <CornerDownLeft className="h-3 w-3 mr-1" /> Send Back
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 text-xs text-destructive hover:text-destructive">
                      <XCircle className="h-3 w-3 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* F. Tasks Due Today */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Tasks Due Today</h3>
            </div>
            <div className="space-y-2">
              {hrHeadTasks.filter(t => t.dueDate === "2026-02-18").map(task => (
                <div key={task.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div className="flex items-center gap-3">
                    <Badge className={`text-[10px] ${priorityColor[task.priority]}`}>{task.priority}</Badge>
                    <span className="text-sm text-foreground">{task.title}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground capitalize">{task.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1/3) */}
        <div className="space-y-6">

          {/* Active Requisitions card */}
          <div
            className="rounded-xl border border-border bg-card shadow-card p-5 cursor-pointer hover:shadow-elevated transition-shadow"
            onClick={() => navigate("/app/hr-head/approvals?status=all")}
          >
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Active Requisitions</h3>
            </div>
            <p className="text-2xl font-bold text-foreground">{kpiSummary.activeRequisitions}</p>
            <p className="text-xs text-muted-foreground mt-1">View all requisitions →</p>
          </div>

          {/* B. AI Feasibility Panel */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">AI Feasibility</h3>
            </div>
            <div className="space-y-3">
              {topFeasibility.slice(0, 3).map(f => {
                const req = hrRequisitions.find(r => r.id === f.reqId)!;
                return (
                  <div
                    key={f.reqId}
                    className="rounded-lg border border-border p-3 space-y-2 cursor-pointer hover:bg-muted/30 transition-colors"
                    onClick={() => navigate(`/app/hr-head/feasibility?req=${f.reqId}`)}
                  >
                    <p className="text-xs font-medium text-foreground">{req.title}</p>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-muted-foreground">Skills Fit</span>
                        <Progress value={f.skillsFitScore} className="h-1.5 mt-1" />
                        <span className="text-foreground font-medium">{f.skillsFitScore}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Exp/Comp Fit</span>
                        <Progress value={f.expCompFitScore} className="h-1.5 mt-1" />
                        <span className="text-foreground font-medium">{f.expCompFitScore}%</span>
                      </div>
                    </div>
                    <div className="flex justify-between text-[10px]">
                      <span className="text-muted-foreground">Difficulty: <span className={difficultyColor[f.difficultyToHire]}>{f.difficultyToHire}</span></span>
                      <span className="text-muted-foreground">Median: AED {f.marketMedianSalary.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <a href="/app/hr-head/feasibility" className="text-xs text-accent hover:underline mt-3 inline-flex items-center gap-1">
              View all reports <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          {/* C. Market Intelligence */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Market Intelligence</h3>
            </div>
            <div className="space-y-3">
              {marketIntelligence.slice(0, 3).map(mi => (
                <div key={mi.role} className="rounded-lg border border-border p-3 space-y-1">
                  <p className="text-xs font-medium text-foreground">{mi.role}</p>
                  <div className="flex flex-wrap gap-1">
                    {mi.trendingSkills.slice(0, 3).map(s => (
                      <span key={s} className="text-[9px] bg-muted rounded px-1.5 py-0.5 text-muted-foreground">{s}</span>
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>TTF: {mi.expectedTimeToFill}d</span>
                    <span>Availability: <span className={difficultyColor[mi.talentAvailability === "high" ? "low" : mi.talentAvailability === "low" ? "high" : "medium"]}>{mi.talentAvailability}</span></span>
                  </div>
                </div>
              ))}
            </div>
            <a href="/app/hr-head/market-intelligence" className="text-xs text-accent hover:underline mt-3 inline-flex items-center gap-1">
              Full insights <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          {/* E. Risk & Compliance */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Risk & Compliance</h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Bias Shield</span>
                <Badge className={complianceData.biasShieldStatus ? "bg-accent/10 text-accent text-[10px]" : "bg-destructive/10 text-destructive text-[10px]"}>
                  {complianceData.biasShieldStatus ? "ON" : "OFF"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Transcript Retention</span>
                <span className="text-foreground font-medium">{complianceData.transcriptRetentionMonths} months</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Consent Compliance</span>
                <span className="text-foreground font-medium">{complianceData.consentCompliance}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Missing Approvals</span>
                <span className="text-destructive font-medium">{complianceData.missingApprovals}</span>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {riskFlags.slice(0, 2).map((rf, i) => (
                <div key={i} className="flex items-start gap-2 text-[10px]">
                  <AlertTriangle className={`h-3 w-3 mt-0.5 flex-shrink-0 ${rf.severity === "high" ? "text-destructive" : "text-amber-500"}`} />
                  <span className="text-muted-foreground">{rf.message}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Smart Buttons */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">AI Actions</h3>
            </div>
            <div className="space-y-2">
              {[
                "AI Suggest Budget",
                "AI Detect JD-Salary Mismatch",
                "AI Recommend Hiring Strategy",
                "AI Highlight Risk",
                "AI Draft Approval Notes",
              ].map(action => (
                <Button key={action} variant="outline" size="sm" className="w-full justify-start text-xs h-8">
                  <Sparkles className="h-3 w-3 mr-2 text-accent" />
                  {action}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
