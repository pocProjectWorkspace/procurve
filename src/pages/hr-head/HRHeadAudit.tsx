import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Shield, AlertTriangle, TrendingUp, ChevronDown, ChevronRight,
  Clock, FileText, User, CheckCircle, XCircle
} from "lucide-react";

// ─── Mock executive audit data ──────────────────────────────────────
const complianceScore = 82;

const kpis = [
  { label: "Compliance Score", value: "82%", icon: Shield, color: "text-accent" },
  { label: "SLA Breaches", value: 5, icon: Clock, color: "text-destructive" },
  { label: "Open Alerts", value: 9, icon: AlertTriangle, color: "text-amber-500" },
  { label: "Offer Accept Rate", value: "74%", icon: TrendingUp, color: "text-green-500" },
];

const alerts = [
  { id: "1", severity: "high", rule_key: "offer_above_band", reason: "Offer for Senior Dev (REQ-034) exceeds approved band by 18% without HR Head approval.", entity: "Offer #OF-112", date: "17 Feb 2026" },
  { id: "2", severity: "high", rule_key: "docs_incomplete_offer", reason: "Offer sent to candidate Fatima Noor but document verification is still pending (2/5 docs verified).", entity: "Case HC-003", date: "16 Feb 2026" },
  { id: "3", severity: "high", rule_key: "jd_edited_post_approval", reason: "JD for Cloud Architect (REQ-028) was edited after HR Head approval — must-have skills changed.", entity: "Requisition REQ-028", date: "15 Feb 2026" },
  { id: "4", severity: "medium", rule_key: "feedback_missing_24h", reason: "Interview feedback for Omar Rashid (Round 2) not submitted after 36 hours.", entity: "Interview INT-089", date: "16 Feb 2026" },
  { id: "5", severity: "medium", rule_key: "stage_moved_backward", reason: "Candidate Sara Ahmed moved from HR Round back to Interview R1 manually by Recruiter.", entity: "Application APP-045", date: "14 Feb 2026" },
  { id: "6", severity: "medium", rule_key: "excessive_overrides", reason: "User 'Hassan Zaidi' performed 7 stage overrides in the last 7 days — pattern flagged.", entity: "User Activity", date: "17 Feb 2026" },
  { id: "7", severity: "high", rule_key: "offer_above_band", reason: "DevOps Lead offer (REQ-041) is 12% above band with no justification on record.", entity: "Offer #OF-118", date: "17 Feb 2026" },
  { id: "8", severity: "medium", rule_key: "feedback_missing_24h", reason: "Panel member Layla Mansour has 3 pending feedbacks older than 48 hours.", entity: "Panel Activity", date: "15 Feb 2026" },
  { id: "9", severity: "high", rule_key: "docs_incomplete_offer", reason: "Background check incomplete but offer letter generated for Yousef Habib.", entity: "Case HC-005", date: "16 Feb 2026" },
];

const dropOffReasons = [
  { reason: "Salary mismatch", pct: 32 },
  { reason: "Better counter-offer", pct: 24 },
  { reason: "Notice period too long", pct: 18 },
  { reason: "Candidate ghosted", pct: 14 },
  { reason: "Role changed", pct: 12 },
];

// Timeline for drill-down
const mockTimeline = [
  { event: "Requisition created", by: "Aisha Khan", role: "Owner", date: "01 Feb 2026" },
  { event: "JD approved by HR Head", by: "Sara Ahmed", role: "HR Head", date: "03 Feb 2026" },
  { event: "JD edited after approval ⚠️", by: "Aisha Khan", role: "Owner", date: "05 Feb 2026" },
  { event: "12 candidates sourced", by: "System", role: "Recruiter", date: "06 Feb 2026" },
  { event: "Offer drafted — above band", by: "Mohammed Al-Farsi", role: "HR Team", date: "14 Feb 2026" },
  { event: "Offer sent without full doc verification", by: "Mohammed Al-Farsi", role: "HR Team", date: "16 Feb 2026" },
];

const sevStyle: Record<string, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-amber-500/10 text-amber-600",
};

export default function HRHeadAudit() {
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "high" | "medium">("all");

  const filteredAlerts = filter === "all" ? alerts : alerts.filter(a => a.severity === filter);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Executive Audit & Governance</h1>
        <p className="text-sm text-muted-foreground">Organization-level compliance, risk alerts, and SLA tracking</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map(k => (
          <Card key={k.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <k.icon className={`h-5 w-5 ${k.color}`} />
              <div>
                <p className="text-2xl font-bold text-foreground">{k.value}</p>
                <p className="text-xs text-muted-foreground">{k.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Compliance Score Bar */}
      <Card>
        <CardContent className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Hiring Compliance Score</p>
            <span className={`text-lg font-bold ${complianceScore >= 80 ? "text-green-500" : complianceScore >= 60 ? "text-amber-500" : "text-destructive"}`}>
              {complianceScore}%
            </span>
          </div>
          <Progress value={complianceScore} className="h-3" />
          <p className="text-[10px] text-muted-foreground">Measured across SLA adherence, feedback completion, doc verification, and approval compliance.</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Risk Alerts & Exceptions</h2>
            <div className="flex gap-1">
              {(["all", "high", "medium"] as const).map(f => (
                <Button key={f} size="sm" variant={filter === f ? "default" : "ghost"} className="text-xs capitalize h-7" onClick={() => setFilter(f)}>
                  {f === "all" ? "All" : f}
                </Button>
              ))}
            </div>
          </div>

          {filteredAlerts.map(alert => (
            <Collapsible key={alert.id} open={expandedAlert === alert.id} onOpenChange={() => setExpandedAlert(expandedAlert === alert.id ? null : alert.id)}>
              <div className={`rounded-lg border p-3 ${sevStyle[alert.severity]}`}>
                <CollapsibleTrigger className="w-full text-left">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className={`h-4 w-4 mt-0.5 shrink-0 ${alert.severity === "high" ? "text-destructive" : "text-amber-500"}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={`text-[10px] ${sevStyle[alert.severity]}`}>{alert.severity.toUpperCase()}</Badge>
                        <span className="text-[10px] text-muted-foreground">{alert.entity}</span>
                        <span className="text-[10px] text-muted-foreground ml-auto">{alert.date}</span>
                      </div>
                      <p className="text-xs mt-1">{alert.reason}</p>
                    </div>
                    {expandedAlert === alert.id ? <ChevronDown className="h-4 w-4 shrink-0" /> : <ChevronRight className="h-4 w-4 shrink-0" />}
                  </div>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                    <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Case Timeline</p>
                    <div className="border-l-2 border-border ml-2 pl-3 space-y-2">
                      {mockTimeline.map((t, i) => (
                        <div key={i} className="relative">
                          <div className="absolute -left-[17px] top-1 h-2 w-2 rounded-full bg-accent" />
                          <p className="text-[11px] font-medium text-foreground">{t.event}</p>
                          <div className="flex items-center gap-1.5">
                            <User className="h-3 w-3 text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground">{t.by} ({t.role})</span>
                            <span className="text-[10px] text-muted-foreground ml-auto">{t.date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ))}
        </div>

        {/* Drop-off + SLA */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Top Drop-off Reasons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {dropOffReasons.map(d => (
                <div key={d.reason} className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs text-foreground">{d.reason}</span>
                      <span className="text-xs font-medium text-foreground">{d.pct}%</span>
                    </div>
                    <Progress value={d.pct} className="h-1.5" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">SLA Compliance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Approval → 48h", met: true, avg: "1.2 days" },
                { label: "Panel Schedule → 72h", met: true, avg: "2.1 days" },
                { label: "Feedback Submit → 24h", met: false, avg: "1.8 days" },
                { label: "HR Round → 5 days", met: false, avg: "6.3 days" },
                { label: "Offer Letter → 48h", met: true, avg: "1.5 days" },
              ].map(sla => (
                <div key={sla.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {sla.met ? <CheckCircle className="h-3.5 w-3.5 text-green-500" /> : <XCircle className="h-3.5 w-3.5 text-destructive" />}
                    <span className="text-xs text-foreground">{sla.label}</span>
                  </div>
                  <span className={`text-xs font-medium ${sla.met ? "text-green-500" : "text-destructive"}`}>{sla.avg}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
