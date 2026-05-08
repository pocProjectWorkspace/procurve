import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ownerRequisitions, daysSinceSubmitted } from "@/data/ownerMockData";
import { CheckCircle, Clock, XCircle, Sparkles, AlertTriangle, ArrowRight, Timer } from "lucide-react";

const approvalHistory = [
  { id: "ap-1", reqId: "REQ-2025-001", roleTitle: "Senior React Developer", status: "approved", submittedAt: "2025-01-15", decidedAt: "2025-01-17", reviewer: "HR Head", reason: "Budget and requirements approved", slaHours: 48 },
  { id: "ap-2", reqId: "REQ-2025-002", roleTitle: "Product Manager", status: "pending", submittedAt: "2025-02-16", decidedAt: null, reviewer: "HR Head", reason: null, slaHours: null },
  { id: "ap-3", reqId: "REQ-2025-003", roleTitle: "DevOps Engineer", status: "approved", submittedAt: "2025-01-25", decidedAt: "2025-01-28", reviewer: "HR Head", reason: "Approved with minor budget adjustment", slaHours: 72 },
  { id: "ap-4", reqId: "REQ-2025-005", roleTitle: "Data Scientist", status: "approved", submittedAt: "2024-12-20", decidedAt: "2024-12-23", reviewer: "HR Head", reason: "High priority role approved", slaHours: 72 },
  { id: "ap-5", reqId: "REQ-2025-007", roleTitle: "Marketing Manager", status: "rejected", submittedAt: "2025-02-01", decidedAt: "2025-02-05", reviewer: "HR Head", reason: "Budget exceeds department allocation. Consider reducing requirements or adjusting salary band.", slaHours: 96 },
  { id: "ap-6", reqId: "REQ-2025-009", roleTitle: "HR Business Partner", status: "pending", submittedAt: "2025-02-18", decidedAt: null, reviewer: "HR Head", reason: null, slaHours: null },
  { id: "ap-7", reqId: "REQ-2025-011", roleTitle: "Finance Analyst", status: "pending", submittedAt: "2025-02-17", decidedAt: null, reviewer: "HR Head", reason: null, slaHours: null },
];

const statusIcons: Record<string, typeof CheckCircle> = {
  approved: CheckCircle,
  pending: Clock,
  rejected: XCircle,
};

const statusColors: Record<string, string> = {
  approved: "bg-accent/20 text-accent",
  pending: "bg-gold/20 text-foreground",
  rejected: "bg-destructive/20 text-destructive",
};

export default function OwnerApprovalTracker() {
  const rejected = approvalHistory.filter(a => a.status === "rejected");
  const pending = approvalHistory.filter(a => a.status === "pending");

  return (
    <div className="space-y-6 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Approval Tracker</h1>
        <p className="text-muted-foreground">Track requisition approvals and HR Head decisions</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Pending", count: approvalHistory.filter(a => a.status === "pending").length, color: "text-gold", icon: Clock },
          { label: "Approved", count: approvalHistory.filter(a => a.status === "approved").length, color: "text-accent", icon: CheckCircle },
          { label: "Rejected", count: approvalHistory.filter(a => a.status === "rejected").length, color: "text-destructive", icon: XCircle },
        ].map(s => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-4 flex items-center gap-3">
              <s.icon className={`h-8 w-8 ${s.color}`} />
              <div>
                <p className="text-2xl font-bold text-foreground">{s.count}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* SLA Timers for pending */}
      {pending.length > 0 && (
        <Card className="shadow-card border-gold/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2"><Timer className="h-5 w-5 text-gold" /> Pending Approval SLA</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pending.map(p => {
              const days = daysSinceSubmitted(p.submittedAt);
              const overdue = days !== null && days > 2;
              return (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium text-foreground">{p.roleTitle}</p>
                    <p className="text-xs text-muted-foreground">Submitted {p.submittedAt}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={overdue ? "bg-destructive/20 text-destructive" : "bg-gold/20 text-foreground"}>
                      {days}d waiting {overdue && "⚠ SLA breached"}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Approval Table */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Approval History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Req ID</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Decided</TableHead>
                <TableHead>SLA</TableHead>
                <TableHead>Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {approvalHistory.map(item => {
                const Icon = statusIcons[item.status] || Clock;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-xs">{item.reqId}</TableCell>
                    <TableCell className="font-medium">{item.roleTitle}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[item.status] || "bg-muted"}>
                        <Icon className="h-3 w-3 mr-1" /> {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.submittedAt}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.decidedAt || "—"}</TableCell>
                    <TableCell className="text-sm">
                      {item.slaHours ? (
                        <Badge variant="outline" className={item.slaHours > 48 ? "text-destructive" : "text-accent"}>{item.slaHours}h</Badge>
                      ) : (
                        <Badge variant="outline">{daysSinceSubmitted(item.submittedAt)}d</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm max-w-[200px] truncate">{item.reason || "—"}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* AI Revision Suggestions for Rejected */}
      {rejected.length > 0 && (
        <Card className="shadow-card border-destructive/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" /> AI Revision Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {rejected.map(r => (
              <div key={r.id} className="p-4 rounded-lg bg-muted/50 space-y-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <span className="font-medium text-foreground">{r.roleTitle}</span>
                  <span className="text-sm text-muted-foreground">— {r.reason}</span>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p className="font-medium text-foreground">Suggested revisions:</p>
                  <p>• Reduce budget range by 10-15% to align with department allocation</p>
                  <p>• Consider "Mid" experience level instead of "Senior" to lower band</p>
                  <p>• Relax location requirement to include "Remote" for wider talent pool</p>
                  <p>• Remove 1-2 nice-to-have skills to broaden candidate pool</p>
                </div>
                <Button size="sm" variant="outline">
                  <ArrowRight className="h-4 w-4 mr-1" /> Apply Suggestions & Resubmit
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
