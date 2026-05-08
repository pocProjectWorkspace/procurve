import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { ownerRequisitions, ownerAlerts, daysSinceSubmitted, getAISuggestions } from "@/data/ownerMockData";
import { formatStatusLabel } from "@/lib/formatters";
import {
  FileText, Clock, CheckCircle, Users, DollarSign, AlertTriangle, Plus, ArrowRight,
  TrendingUp, Zap, Sparkles, Timer, Activity, Gauge, Send, ShieldAlert
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const statusColors: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  ready_for_approval: "bg-accent/10 text-accent",
  pending_approval: "bg-gold/20 text-foreground",
  approved: "bg-accent/20 text-accent",
  rejected: "bg-destructive/20 text-destructive",
  live: "bg-accent text-accent-foreground",
  interviewing: "bg-primary/20 text-primary",
  offer_stage: "bg-platinum/20 text-foreground",
  closed: "bg-muted text-muted-foreground",
};

const difficultyColors: Record<string, string> = {
  Low: "bg-accent/20 text-accent",
  Medium: "bg-gold/20 text-foreground",
  High: "bg-destructive/20 text-destructive",
};

const alertTypeIcons: Record<string, typeof AlertTriangle> = {
  approval_pending: Clock,
  panel_missing: Users,
  weights_incomplete: Zap,
  budget_missing: DollarSign,
  rejected: AlertTriangle,
  ready_to_submit: Send,
};

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const stats = {
    open: ownerRequisitions.filter(r => ["draft", "ready_for_approval"].includes(r.status)).length,
    pending: ownerRequisitions.filter(r => r.status === "pending_approval").length,
    approved: ownerRequisitions.filter(r => ["approved", "live"].includes(r.status)).length,
    interviewing: ownerRequisitions.filter(r => r.status === "interviewing").length,
    offer: ownerRequisitions.filter(r => r.status === "offer_stage").length,
    rejected: ownerRequisitions.filter(r => r.status === "rejected").length,
    closed: ownerRequisitions.filter(r => r.status === "closed").length,
  };
  const totalCount = ownerRequisitions.length;

  const pendingReqs = ownerRequisitions.filter(r => r.status === "pending_approval");
  const activeReqs = ownerRequisitions.filter(r => !["closed"].includes(r.status));

  // Pick first non-complete req for AI suggestions
  const suggestReq = ownerRequisitions.find(r => r.healthScore < 100 && r.status !== "closed") || ownerRequisitions[0];
  const suggestions = getAISuggestions(suggestReq);

  return (
    <div className="space-y-6 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Requirement Owner Dashboard</h1>
          <p className="text-muted-foreground">Manage your requisitions and track hiring progress</p>
        </div>
        <Button onClick={() => navigate("/app/owner/requisitions/new")} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Plus className="h-4 w-4 mr-2" /> Create Requisition
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
      {[
          { label: "Total", value: totalCount, icon: FileText, color: "text-primary" },
          { label: "Open / Draft", value: stats.open, icon: FileText, color: "text-primary" },
          { label: "Pending Approval", value: stats.pending, icon: Clock, color: "text-gold" },
          { label: "Approved / Live", value: stats.approved, icon: CheckCircle, color: "text-accent" },
          { label: "Interviewing", value: stats.interviewing, icon: Users, color: "text-primary" },
          { label: "Offer Stage", value: stats.offer, icon: DollarSign, color: "text-platinum" },
          { label: "Rejected", value: stats.rejected, icon: AlertTriangle, color: "text-destructive" },
        ].map(s => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <s.icon className={`h-8 w-8 ${s.color}`} />
                <div>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Premium Widgets Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Requisition Health Scores */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><Gauge className="h-4 w-4 text-accent" /> Health Scores</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeReqs.slice(0, 5).map(req => (
              <div key={req.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-foreground truncate max-w-[140px]">{req.roleTitle}</span>
                  <span className={`text-xs font-bold ${req.healthScore >= 80 ? "text-accent" : req.healthScore >= 50 ? "text-gold" : "text-destructive"}`}>{req.healthScore}%</span>
                </div>
                <Progress value={req.healthScore} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Approval SLA Timer */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><Timer className="h-4 w-4 text-gold" /> Approval SLA</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingReqs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No pending approvals</p>
            ) : pendingReqs.map(req => {
              const days = daysSinceSubmitted(req.submittedAt);
              const overdue = days !== null && days > 2;
              return (
                <div key={req.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium text-foreground">{req.roleTitle}</p>
                    <p className="text-xs text-muted-foreground">{req.reqId}</p>
                  </div>
                  <Badge className={overdue ? "bg-destructive/20 text-destructive" : "bg-gold/20 text-foreground"}>
                    {days !== null ? `${days}d waiting` : "—"}
                    {overdue && " ⚠"}
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* AI Recommended Improvements */}
        <Card className="shadow-card border-accent/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" /> AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-xs text-muted-foreground mb-1">For: <span className="font-medium text-foreground">{suggestReq.roleTitle}</span></p>
            {suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-xs">
                <Activity className="h-3 w-3 mt-0.5 text-accent shrink-0" />
                <span className="text-muted-foreground">{s}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Requisitions Table - Full Width */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">My Active Requisitions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Req ID</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeReqs.slice(0, 10).map(req => (
                <TableRow key={req.id}>
                  <TableCell className="font-mono text-xs">{req.reqId}</TableCell>
                  <TableCell className="font-medium">{req.roleTitle}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[req.status] || "bg-muted"}>
                      {formatStatusLabel(req.status)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={req.healthScore} className="h-1.5 w-12" />
                      <span className={`text-xs font-bold ${req.healthScore >= 80 ? "text-accent" : req.healthScore >= 50 ? "text-gold" : "text-destructive"}`}>{req.healthScore}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={difficultyColors[req.difficulty]}>{req.difficulty}</Badge>
                  </TableCell>
                  <TableCell className="text-xs">{req.budgetSet ? `${req.budgetMin / 1000}k–${req.budgetMax / 1000}k` : "—"}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost" onClick={() => navigate(`/app/owner/requisitions/${req.id}`)}>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alerts + Market */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-destructive" /> Action Required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ownerAlerts.map(alert => {
              const Icon = alertTypeIcons[alert.type] || AlertTriangle;
              return (
                <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${alert.type === "ready_to_submit" ? "text-accent" : "text-destructive"}`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{alert.roleTitle}</p>
                    <p className="text-xs text-muted-foreground">{alert.message}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" /> Market Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { role: "Senior React Developer", difficulty: "Medium", salary: "25k–35k AED", tte: "35 days" },
              { role: "Data Scientist", difficulty: "High", salary: "30k–45k AED", tte: "50 days" },
              { role: "Product Manager", difficulty: "Low", salary: "20k–30k AED", tte: "25 days" },
            ].map(item => (
              <div key={item.role} className="p-3 rounded-lg bg-muted/50 space-y-1">
                <p className="text-sm font-medium text-foreground">{item.role}</p>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span>Difficulty: <Badge variant="outline" className="ml-1">{item.difficulty}</Badge></span>
                  <span>Est. TTH: {item.tte}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
