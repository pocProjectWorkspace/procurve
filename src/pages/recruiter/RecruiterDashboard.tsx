import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import StatCard from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  FileText, Users, Sparkles, Calendar, AlertTriangle, Search,
  Brain, Zap, Video, MailWarning, ArrowRight, CheckCircle2, Clock
} from "lucide-react";
import {
  recruiterKPIs, recruiterCandidates, recruiterInterviews,
  recruiterDailyTasks, aiInsights, recruiterPipelineStats,
} from "@/data/recruiterMockData";

const priorityColor: Record<string, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-amber-500/10 text-amber-600",
  low: "bg-muted text-muted-foreground",
};
const insightIcon: Record<string, string> = {
  warning: "text-amber-500", alert: "text-destructive", suggestion: "text-accent", info: "text-primary",
};

const funnelStageMap: Record<string, string> = {
  Screening: "screening",
  "Round 1": "interview_1",
  "Round 2": "interview_2",
  "HR Round": "hr_round",
  Offer: "offer",
};

export default function RecruiterDashboard() {
  const navigate = useNavigate();

  const missingInfoCount = recruiterCandidates.filter(c => c.missingInfo).length;
  const interviewsToday = recruiterInterviews.filter(i => i.status === "scheduled").slice(0, 3);
  const overdueCount = recruiterInterviews.filter(i => i.status === "overdue").length;

  const activeCandidates = recruiterCandidates.filter(c => c.stage !== "rejected");
  const avgScore = Math.round(activeCandidates.reduce((s, c) => s + c.aiScore, 0) / activeCandidates.length);

  const funnelStages = [
    { label: "Screening", value: recruiterPipelineStats.screening, total: 100 },
    { label: "Round 1", value: recruiterPipelineStats.interview_1, total: recruiterPipelineStats.screening },
    { label: "Round 2", value: recruiterPipelineStats.interview_2, total: recruiterPipelineStats.interview_1 },
    { label: "HR Round", value: recruiterPipelineStats.hr_round, total: recruiterPipelineStats.interview_2 },
    { label: "Offer", value: recruiterPipelineStats.offer, total: recruiterPipelineStats.hr_round },
  ];

  const totalFields = activeCandidates.length * 6;
  const missingTotal = recruiterCandidates.filter(c => c.missingInfo).length;
  const completeness = Math.round(((totalFields - missingTotal) / totalFields) * 100);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard label="Open Roles" value={recruiterKPIs.openRequisitions} icon={FileText} trend="+2 this week" trendUp href="/app/recruiter/requisitions?filter=open" />
        <StatCard label="In Pipeline" value={recruiterKPIs.activeCandidates} icon={Users} trend="across 7 roles" href="/app/recruiter/candidates?filter=in_pipeline" />
        <StatCard label="AI Shortlisted" value={recruiterKPIs.aiShortlisted} icon={Sparkles} accent href="/app/recruiter/ai-shortlist" />
        <StatCard label="Missing Info" value={missingInfoCount} icon={MailWarning} trend="pending" trendUp={false} href="/app/recruiter/missing-info" />
        <StatCard label="Interviews Today" value={interviewsToday.length} icon={Calendar} trend={overdueCount > 0 ? `${overdueCount} overdue` : undefined} trendUp={false} href="/app/recruiter/scheduling?tab=today" />
        <StatCard label="Avg Match Score" value={`${avgScore}%`} icon={Brain} href="/app/recruiter/analytics?tab=match-score" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "View AI Shortlist", icon: Sparkles, path: "/app/recruiter/ai-shortlist", color: "text-accent" },
          { label: "Missing Info Queue", icon: MailWarning, path: "/app/recruiter/missing-info", color: "text-amber-500" },
          { label: "Schedule Interview", icon: Calendar, path: "/app/recruiter/scheduling", color: "text-primary" },
          { label: "Search Candidates", icon: Search, path: "/app/recruiter/candidates", color: "text-foreground" },
        ].map(a => (
          <Button key={a.label} variant="outline" className="h-14 justify-start gap-3 text-xs" onClick={() => navigate(a.path)}>
            <a.icon className={`h-4 w-4 ${a.color}`} />
            {a.label}
            <ArrowRight className="h-3 w-3 ml-auto text-muted-foreground" />
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left 2/3 */}
        <div className="col-span-2 space-y-6">
          {/* Pipeline Funnel */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Pipeline Funnel</h3>
              <span className="text-[10px] text-muted-foreground ml-auto">100 total candidates</span>
            </div>
            <div className="space-y-3">
              {funnelStages.map((s, i) => {
                const dropOff = i > 0 ? Math.round((1 - s.value / s.total) * 100) : 0;
                const isBottleneck = dropOff > 50;
                const stageKey = funnelStageMap[s.label] || s.label.toLowerCase();
                return (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 cursor-pointer hover:bg-muted/30 rounded-lg px-1 py-0.5 transition-colors"
                    onClick={() => navigate(`/app/recruiter/candidates?stage=${stageKey}`)}
                  >
                    <span className="w-20 text-xs text-muted-foreground text-right">{s.label}</span>
                    <div className="flex-1 h-7 rounded-md bg-muted/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(s.value / 100) * 100}%` }}
                        transition={{ duration: 0.6, delay: i * 0.08 }}
                        className={`h-full rounded-md flex items-center justify-end pr-2 ${isBottleneck ? "bg-gradient-to-r from-destructive/80 to-destructive" : "bg-gradient-to-r from-primary to-accent"}`}
                      >
                        <span className="text-[10px] font-bold text-primary-foreground">{s.value}</span>
                      </motion.div>
                    </div>
                    {i > 0 && (
                      <span className={`w-16 text-[10px] text-right ${isBottleneck ? "text-destructive font-medium" : "text-muted-foreground"}`}>
                        -{dropOff}% {isBottleneck && "⚠"}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Advanced Widgets */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border bg-card shadow-card p-4 space-y-2">
              <span className="text-[10px] text-muted-foreground">Data Completeness</span>
              <p className="text-2xl font-bold text-foreground">{completeness}%</p>
              <Progress value={completeness} className="h-1.5" />
              <p className="text-[10px] text-muted-foreground">{missingInfoCount} candidates need info</p>
            </div>
            <div className="rounded-xl border border-border bg-card shadow-card p-4 space-y-2">
              <span className="text-[10px] text-muted-foreground">AI Confidence</span>
              <p className="text-2xl font-bold text-accent">87%</p>
              <Progress value={87} className="h-1.5" />
              <p className="text-[10px] text-muted-foreground">Based on data quality</p>
            </div>
            <div className="rounded-xl border border-border bg-card shadow-card p-4 space-y-2">
              <span className="text-[10px] text-muted-foreground">Risk Flags</span>
              <p className="text-2xl font-bold text-destructive">{recruiterCandidates.filter(c => c.riskFlag).length}</p>
              <div className="flex gap-1 flex-wrap">
                <Badge className="text-[8px] bg-destructive/10 text-destructive">Skill mismatch</Badge>
                <Badge className="text-[8px] bg-amber-500/10 text-amber-600">Salary gap</Badge>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">AI Insights</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {aiInsights.slice(0, 4).map(insight => (
                <div key={insight.id} className="rounded-lg border border-border p-3 space-y-1.5">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className={`h-3.5 w-3.5 mt-0.5 flex-shrink-0 ${insightIcon[insight.type]}`} />
                    <div>
                      <p className="text-xs font-medium text-foreground">{insight.title}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{insight.description}</p>
                    </div>
                  </div>
                  {insight.action && (
                    <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-accent">
                      <Sparkles className="h-3 w-3 mr-1" /> {insight.action}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1/3 */}
        <div className="space-y-6">
          {/* Upcoming Interviews */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Video className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Upcoming Interviews</h3>
              {overdueCount > 0 && <Badge className="text-[9px] bg-destructive/10 text-destructive ml-auto">{overdueCount} overdue</Badge>}
            </div>
            <div className="space-y-2">
              {interviewsToday.map(iv => (
                <div
                  key={iv.id}
                  className="rounded-lg border border-border p-3 space-y-1 cursor-pointer hover:bg-muted/30 transition-colors"
                  onClick={() => navigate(`/app/recruiter/scheduling`)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground">{iv.candidateName}</span>
                    <span className="text-[10px] text-muted-foreground">R{iv.round}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{iv.role}</p>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">
                      {new Date(iv.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })},{" "}
                      {new Date(iv.scheduledAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    {iv.confirmed ? (
                      <span className="text-accent flex items-center gap-0.5"><CheckCircle2 className="h-3 w-3" /> Confirmed</span>
                    ) : (
                      <span className="text-amber-600 flex items-center gap-0.5"><Clock className="h-3 w-3" /> Pending</span>
                    )}
                  </div>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full text-[10px] text-accent" onClick={() => navigate("/app/recruiter/scheduling")}>
                View All Interviews <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>

          {/* Smart Follow-ups */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <MailWarning className="h-4 w-4 text-amber-500" />
              <h3 className="text-sm font-semibold text-foreground">Smart Follow-ups</h3>
            </div>
            <div className="space-y-2">
              {recruiterCandidates.filter(c => c.whatsappStatus === "no_response").slice(0, 4).map(c => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border border-border p-2.5">
                  <div>
                    <span className="text-xs font-medium text-foreground">{c.name}</span>
                    <p className="text-[10px] text-muted-foreground">{c.missingInfo} · No response &gt;48h</p>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 text-accent">Ping</Button>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full text-[10px] text-accent" onClick={() => navigate("/app/recruiter/missing-info")}>
                View Full Queue <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Tasks — Full Width */}
      <div className="rounded-xl border border-border bg-card shadow-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-foreground">Today's Tasks</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {recruiterDailyTasks.map(task => (
            <div key={task.id} className={`flex items-center gap-2 rounded-lg border border-border p-2.5 ${task.done ? "opacity-50" : ""}`}>
              <CheckCircle2 className={`h-3.5 w-3.5 flex-shrink-0 ${task.done ? "text-accent" : "text-muted-foreground"}`} />
              <span className={`text-xs flex-1 ${task.done ? "line-through text-muted-foreground" : "text-foreground"}`}>{task.title}</span>
              <Badge className={`text-[8px] ${priorityColor[task.priority]}`}>{task.priority}</Badge>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
