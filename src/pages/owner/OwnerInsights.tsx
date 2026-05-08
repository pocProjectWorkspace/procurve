import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, FunnelChart, Funnel, LabelList, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import {
  TrendingUp, Clock, DollarSign, Users, Target, AlertTriangle, Sparkles,
  ChevronDown, ChevronUp, Zap, BarChart3, Shield, Brain, Timer,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

// ─── Mock Data ───
const healthBreakdown = [
  { label: "JD Completeness", weight: 20, score: 18 },
  { label: "Skill Weights", weight: 20, score: 16 },
  { label: "Psychometric Defined", weight: 15, score: 12 },
  { label: "Panel Configured", weight: 15, score: 13 },
  { label: "Budget Entered", weight: 10, score: 10 },
  { label: "HR SLA Compliance", weight: 10, score: 7 },
  { label: "Pipeline Strength", weight: 10, score: 6 },
];
const totalHealth = healthBreakdown.reduce((a, b) => a + b.score, 0);

const funnelData = [
  { name: "Applied", value: 120, fill: "hsl(216, 25%, 70%)" },
  { name: "Screened", value: 85, fill: "hsl(216, 30%, 60%)" },
  { name: "Shortlisted", value: 42, fill: "hsl(232, 50%, 50%)" },
  { name: "Round 1", value: 28, fill: "hsl(232, 60%, 40%)" },
  { name: "Round 2", value: 18, fill: "hsl(232, 70%, 35%)" },
  { name: "HR Round", value: 12, fill: "hsl(170, 80%, 40%)" },
  { name: "Offer", value: 6, fill: "hsl(170, 90%, 35%)" },
  { name: "Hired", value: 4, fill: "hsl(170, 100%, 30%)" },
];

const scoreDistribution = [
  { name: "Excellent Match (90+)", value: 4, color: "hsl(216, 30%, 85%)" },
  { name: "Good Match (75-89)", value: 12, color: "hsl(45, 93%, 47%)" },
  { name: "Partial Match (60-74)", value: 18, color: "hsl(216, 15%, 60%)" },
  { name: "Low Match (<60)", value: 8, color: "hsl(0, 72%, 51%)" },
];

const skillGaps = [
  { skill: "React/TypeScript", missing: 15, total: 42, critical: true },
  { skill: "System Design", missing: 28, total: 42, critical: true },
  { skill: "GraphQL", missing: 32, total: 42, critical: false },
  { skill: "CI/CD", missing: 20, total: 42, critical: true },
  { skill: "Cloud (AWS/GCP)", missing: 25, total: 42, critical: false },
  { skill: "Leadership", missing: 30, total: 42, critical: false },
];

const panelScores = [
  { round: "Technical R1", avgScore: 72, passRate: 64, topReason: "Weak system design" },
  { round: "Technical R2", avgScore: 68, passRate: 50, topReason: "Insufficient depth" },
  { round: "HR Round", avgScore: 78, passRate: 85, topReason: "Salary mismatch" },
  { round: "Manager", avgScore: 75, passRate: 70, topReason: "Culture fit concern" },
];

const psychoRadar = [
  { trait: "Ambiguity", ideal: 80, actual: 65 },
  { trait: "Ownership", ideal: 90, actual: 72 },
  { trait: "Collaboration", ideal: 75, actual: 80 },
  { trait: "Detail", ideal: 85, actual: 60 },
  { trait: "Resilience", ideal: 70, actual: 68 },
  { trait: "Leadership", ideal: 60, actual: 55 },
];

const salaryComparison = [
  { label: "Your Budget", min: 25000, max: 35000 },
  { label: "AI Recommended", min: 28000, max: 38000 },
  { label: "Market Average", min: 27000, max: 40000 },
];

const slaMetrics = [
  { stage: "HR Approval", avgDays: 3.2, target: 2, breach: true },
  { stage: "Panel Scheduling", avgDays: 2.1, target: 2, breach: true },
  { stage: "R1 → R2 Gap", avgDays: 4.5, target: 3, breach: true },
  { stage: "HR Round", avgDays: 4.2, target: 3, breach: true },
  { stage: "Offer Generation", avgDays: 1.8, target: 2, breach: false },
];

const aiRecommendations = [
  { type: "skills", text: "Consider reducing 3 must-have skills to widen the talent pool by ~40%.", impact: "high" },
  { type: "budget", text: "Increase salary band by 8% to improve Excellent Match candidate pool.", impact: "high" },
  { type: "panel", text: "Panel 2 average score is very low (68) → recalibrate scoring rubric.", impact: "medium" },
  { type: "sourcing", text: "Expand sourcing to remote candidates — 60% of top matches are outside Dubai.", impact: "medium" },
  { type: "timeline", text: "HR Round bottleneck detected (4.2 days avg). Consider parallel scheduling.", impact: "high" },
  { type: "psycho", text: "Detail Orientation gap is 25 points — add a take-home assessment.", impact: "low" },
];

function HealthCircle({ score }: { score: number }) {
  const color = score >= 80 ? "text-accent" : score >= 50 ? "text-gold" : "text-destructive";
  const strokeColor = score >= 80 ? "hsl(170,100%,37%)" : score >= 50 ? "hsl(45,93%,47%)" : "hsl(0,72%,51%)";
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(216,20%,90%)" strokeWidth="8" />
        <circle cx="50" cy="50" r="45" fill="none" stroke={strokeColor} strokeWidth="8"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-3xl font-bold ${color}`}>{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

function DifficultyExplainer() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="flex items-center justify-between">
        <Badge className="bg-gold/20 text-foreground text-lg px-4 py-1">Medium</Badge>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            Why? {open ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />}
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="mt-3 space-y-2 text-sm text-muted-foreground">
        <p>• <strong>Must-have skills:</strong> 5 required — moderate specialization</p>
        <p>• <strong>Budget vs Market:</strong> Band is 7% below market median</p>
        <p>• <strong>Experience:</strong> Senior level narrows pool by ~45%</p>
        <p>• <strong>Location:</strong> Dubai has strong tech talent but high competition (15+ open roles)</p>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function OwnerInsights() {
  return (
    <div className="space-y-8 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Insights & Analytics</h1>
        <p className="text-muted-foreground">Executive intelligence across your requisitions</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Avg Time-to-Hire", value: "37 days", icon: Clock, color: "text-primary", sub: "vs 32 avg" },
          { label: "Fill Rate", value: "62%", icon: Target, color: "text-accent", sub: "3 of 5 filled" },
          { label: "Avg Budget Used", value: "85%", icon: DollarSign, color: "text-gold", sub: "within band" },
          { label: "Active Candidates", value: "42", icon: Users, color: "text-primary", sub: "across 5 reqs" },
          { label: "Offer Accept Rate", value: "67%", icon: Zap, color: "text-accent", sub: "2 of 3 accepted" },
        ].map(k => (
          <Card key={k.label} className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <k.icon className={`h-5 w-5 ${k.color}`} />
                <span className="text-xs text-muted-foreground">{k.label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{k.value}</p>
              <p className="text-xs text-muted-foreground">{k.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ─── Section 1: Health Intelligence ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Health Score */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><Shield className="h-4 w-4 text-accent" /> Requisition Health Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <HealthCircle score={totalHealth} />
            <div className="space-y-2">
              {healthBreakdown.map(h => (
                <div key={h.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{h.label}</span>
                    <span className="font-medium text-foreground">{h.score}/{h.weight}</span>
                  </div>
                  <Progress value={(h.score / h.weight) * 100} className="h-1.5" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Difficulty + Time-to-Hire */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><TrendingUp className="h-4 w-4 text-gold" /> Hiring Difficulty</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <DifficultyExplainer />
            <div className="border-t pt-4">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Timer className="h-4 w-4" /> Time-to-Hire Prediction
              </h4>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">38</span>
                <span className="text-sm text-muted-foreground">estimated days</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Historical avg: 35 days</p>
              <Badge variant="outline" className="mt-2 text-xs text-destructive border-destructive/30">
                <AlertTriangle className="h-3 w-3 mr-1" /> 3 days above average
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Offer Acceptance */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><DollarSign className="h-4 w-4 text-accent" /> Offer Acceptance Probability</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <Badge className="bg-gold/20 text-foreground text-lg px-4 py-1">Medium – 65%</Badge>
            </div>
            <div className="space-y-2 text-sm">
              {[
                { factor: "Salary Gap", impact: "-12%", desc: "Budget 7% below market" },
                { factor: "Interview Sentiment", impact: "+8%", desc: "Positive panel feedback" },
                { factor: "Market Demand", impact: "-5%", desc: "15+ competing offers" },
                { factor: "Brand Strength", impact: "+10%", desc: "Strong employer brand" },
              ].map(f => (
                <div key={f.factor} className="flex justify-between items-center p-2 rounded bg-muted/50">
                  <div>
                    <p className="font-medium text-foreground text-xs">{f.factor}</p>
                    <p className="text-xs text-muted-foreground">{f.desc}</p>
                  </div>
                  <span className={`text-xs font-bold ${f.impact.startsWith("+") ? "text-accent" : "text-destructive"}`}>
                    {f.impact}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ─── Section 2: Pipeline Performance ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Hiring Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {funnelData.map((stage, i) => {
                const prev = i > 0 ? funnelData[i - 1].value : stage.value;
                const dropoff = i > 0 ? Math.round((1 - stage.value / prev) * 100) : 0;
                const widthPct = (stage.value / funnelData[0].value) * 100;
                return (
                  <div key={stage.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-foreground font-medium">{stage.name}</span>
                      <span className="text-muted-foreground">
                        {stage.value} {i > 0 && <span className="text-destructive ml-1">-{dropoff}%</span>}
                      </span>
                    </div>
                    <div className="h-6 rounded bg-muted/50 overflow-hidden">
                      <div
                        className="h-full rounded transition-all duration-700"
                        style={{ width: `${widthPct}%`, backgroundColor: stage.fill }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Score Distribution */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Candidate Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={scoreDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value"
                  label={false}>
                  {scoreDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(value: number, name: string) => [`${value} candidates`, name]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {scoreDistribution.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-muted-foreground">{s.name}: <strong className="text-foreground">{s.value}</strong></span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ─── Section 3: Skill Gap Heatmap ─── */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2"><Target className="h-4 w-4 text-destructive" /> Skill Gap Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {skillGaps.map(sg => {
              const pct = Math.round((sg.missing / sg.total) * 100);
              return (
                <div key={sg.skill} className={`p-3 rounded-lg border ${sg.critical ? "border-destructive/30 bg-destructive/5" : "bg-muted/50"}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">{sg.skill}</span>
                    {sg.critical && <Badge variant="outline" className="text-xs text-destructive border-destructive/30">Must-have</Badge>}
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={pct} className="h-2 flex-1" />
                    <span className="text-xs font-bold text-destructive">{pct}% missing</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{sg.missing} of {sg.total} candidates lack this</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ─── Section 4: Interview Intelligence + Psychometric ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel Feedback */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Panel Feedback Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {panelScores.map(ps => (
                <div key={ps.round} className="p-3 rounded-lg bg-muted/50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-foreground">{ps.round}</span>
                    <div className="flex gap-3 text-xs">
                      <span className="text-muted-foreground">Avg: <strong className={ps.avgScore >= 75 ? "text-accent" : "text-gold"}>{ps.avgScore}</strong></span>
                      <span className="text-muted-foreground">Pass: <strong>{ps.passRate}%</strong></span>
                    </div>
                  </div>
                  <Progress value={ps.passRate} className="h-1.5 mb-1" />
                  <p className="text-xs text-destructive/80">Top rejection: {ps.topReason}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Psychometric Radar */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><Brain className="h-4 w-4 text-primary" /> Psychometric Match</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={psychoRadar}>
                <PolarGrid stroke="hsl(216,20%,90%)" />
                <PolarAngleAxis dataKey="trait" tick={{ fontSize: 11, fill: "hsl(216,15%,50%)" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar name="Ideal" dataKey="ideal" stroke="hsl(170,100%,37%)" fill="hsl(170,100%,37%)" fillOpacity={0.15} />
                <Radar name="Actual Avg" dataKey="actual" stroke="hsl(232,70%,30%)" fill="hsl(232,70%,30%)" fillOpacity={0.15} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 text-xs mt-2">
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-accent" /> Ideal Persona</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-primary" /> Candidate Avg</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ─── Section 5: Budget & Salary ─── */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2"><DollarSign className="h-4 w-4" /> Salary Band Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {salaryComparison.map(s => {
              const maxVal = 45000;
              const leftPct = (s.min / maxVal) * 100;
              const widthPct = ((s.max - s.min) / maxVal) * 100;
              return (
                <div key={s.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-foreground font-medium">{s.label}</span>
                    <span className="text-muted-foreground">{(s.min / 1000).toFixed(0)}k – {(s.max / 1000).toFixed(0)}k AED</span>
                  </div>
                  <div className="h-5 rounded bg-muted/50 relative overflow-hidden">
                    <div
                      className="h-full rounded absolute transition-all"
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        backgroundColor: s.label === "Your Budget" ? "hsl(232,70%,30%)" : s.label === "AI Recommended" ? "hsl(170,100%,37%)" : "hsl(45,93%,47%)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            <AlertTriangle className="h-3 w-3 inline mr-1 text-gold" />
            Your budget is 7% below AI recommended band. Consider adjusting to attract top talent.
          </p>
        </CardContent>
      </Card>

      {/* ─── Section 6: SLA Tracking ─── */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2"><Timer className="h-4 w-4 text-destructive" /> SLA & Bottleneck Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {slaMetrics.map(s => (
              <div key={s.stage} className={`p-3 rounded-lg text-center ${s.breach ? "bg-destructive/5 border border-destructive/20" : "bg-muted/50"}`}>
                <p className="text-xs text-muted-foreground mb-1">{s.stage}</p>
                <p className={`text-2xl font-bold ${s.breach ? "text-destructive" : "text-foreground"}`}>{s.avgDays}d</p>
                <p className="text-xs text-muted-foreground">Target: {s.target}d</p>
                {s.breach && <Badge variant="outline" className="text-xs mt-1 text-destructive border-destructive/30">Breach</Badge>}
              </div>
            ))}
          </div>
          <div className="mt-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
            <p className="text-sm font-medium text-destructive flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" /> Bottleneck Detected
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              R1 → R2 gap (4.5 days) and HR Round (4.2 days) exceed target. Consider parallel scheduling.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* ─── Section 7: AI Recommendations ─── */}
      <Card className="shadow-card border-accent/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" /> AI Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {aiRecommendations.map((rec, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-lg bg-muted/50 border">
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${rec.impact === "high" ? "bg-destructive" : rec.impact === "medium" ? "bg-gold" : "bg-accent"}`} />
                <div>
                  <p className="text-sm text-foreground">{rec.text}</p>
                  <Badge variant="outline" className="text-xs mt-1">{rec.impact} impact</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
