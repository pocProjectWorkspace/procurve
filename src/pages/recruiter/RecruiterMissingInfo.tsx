import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  MailWarning, Search, Send, CheckCircle2, XCircle, Edit2,
  AlertTriangle, ChevronLeft, ChevronRight, Clock, Ban
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { recruiterCandidates } from "@/data/recruiterMockData";

// Required fields definition
const REQUIRED_FIELDS = [
  { key: "notice_period", label: "Notice Period", required: true },
  { key: "current_location", label: "Current Location", required: true },
  { key: "expected_salary", label: "Expected Salary", required: true },
  { key: "current_salary", label: "Current Salary", required: false },
  { key: "visa_status", label: "Visa Status", required: true },
  { key: "availability_date", label: "Availability Date", required: true },
  { key: "skills_confirmation", label: "Skills Confirmation", required: true },
  { key: "education_year", label: "Education Year", required: false },
];

type MissingFieldStatus = "pending" | "requested" | "received" | "verified" | "not_applicable";

interface MissingFieldRow {
  candidateId: string;
  candidateName: string;
  role: string;
  fieldKey: string;
  fieldLabel: string;
  status: MissingFieldStatus;
  lastContactAt?: string;
  required: boolean;
}

// Generate mock missing field data from candidates
function generateMissingFieldRows(): MissingFieldRow[] {
  const rows: MissingFieldRow[] = [];
  const statuses: MissingFieldStatus[] = ["pending", "requested", "received", "verified", "not_applicable"];

  recruiterCandidates.forEach((c, idx) => {
    // Every candidate missing some fields
    const missingCount = (idx % 4) + 1; // 1-4 missing fields
    if (missingCount === 0 || idx > 40) return;

    for (let f = 0; f < missingCount && f < REQUIRED_FIELDS.length; f++) {
      const field = REQUIRED_FIELDS[(idx + f) % REQUIRED_FIELDS.length];
      const status = statuses[(idx + f) % statuses.length];
      const daysAgo = (idx * 3 + f) % 14;
      const contactDate = new Date(2026, 1, 18);
      contactDate.setDate(contactDate.getDate() - daysAgo);

      rows.push({
        candidateId: c.id,
        candidateName: c.name,
        role: c.role,
        fieldKey: field.key,
        fieldLabel: field.label,
        status,
        lastContactAt: status !== "pending" ? contactDate.toISOString().split("T")[0] : undefined,
        required: field.required,
      });
    }
  });

  return rows;
}

const allRows = generateMissingFieldRows();

const statusMeta: Record<MissingFieldStatus, { label: string; color: string; icon: any }> = {
  pending: { label: "Pending", color: "bg-destructive/10 text-destructive", icon: AlertTriangle },
  requested: { label: "Requested", color: "bg-amber-500/10 text-amber-600", icon: Send },
  received: { label: "Received", color: "bg-yellow-400/10 text-yellow-600", icon: Clock },
  verified: { label: "Verified", color: "bg-accent/10 text-accent", icon: CheckCircle2 },
  not_applicable: { label: "N/A", color: "bg-muted text-muted-foreground", icon: Ban },
};

const PAGE_SIZE = 15;

export default function RecruiterMissingInfo() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [fieldFilter, setFieldFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [actionDialog, setActionDialog] = useState<{ row: MissingFieldRow; action: string } | null>(null);

  const filtered = useMemo(() => {
    return allRows
      .filter(r => !search || r.candidateName.toLowerCase().includes(search.toLowerCase()) || r.candidateId.toLowerCase().includes(search.toLowerCase()))
      .filter(r => statusFilter === "all" || r.status === statusFilter)
      .filter(r => fieldFilter === "all" || r.fieldKey === fieldFilter)
      .sort((a, b) => {
        const order: Record<MissingFieldStatus, number> = { pending: 0, requested: 1, received: 2, verified: 3, not_applicable: 4 };
        return order[a.status] - order[b.status];
      });
  }, [search, statusFilter, fieldFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Summary counts
  const pendingCount = allRows.filter(r => r.status === "pending").length;
  const requestedCount = allRows.filter(r => r.status === "requested").length;
  const receivedCount = allRows.filter(r => r.status === "received").length;
  const verifiedCount = allRows.filter(r => r.status === "verified").length;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
      <div className="flex items-center gap-2">
        <MailWarning className="h-5 w-5 text-amber-500" />
        <h2 className="text-lg font-semibold text-foreground">Missing Info Tracker</h2>
        <Badge variant="secondary" className="text-xs">{allRows.length} items</Badge>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-4 gap-3">
        {([
          { status: "pending", count: pendingCount, label: "Pending", color: "text-destructive" },
          { status: "requested", count: requestedCount, label: "Requested", color: "text-amber-600" },
          { status: "received", count: receivedCount, label: "Received", color: "text-yellow-600" },
          { status: "verified", count: verifiedCount, label: "Verified", color: "text-accent" },
        ]).map(s => (
          <div key={s.status} className="rounded-xl border border-border bg-card shadow-card p-4 cursor-pointer hover:ring-1 hover:ring-accent transition-all" onClick={() => { setStatusFilter(s.status); setPage(1); }}>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search candidate..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="pl-9 h-9 text-xs" />
        </div>
        <Select value={statusFilter} onValueChange={v => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="h-9 w-[140px] text-xs"><SelectValue placeholder="All Statuses" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {Object.entries(statusMeta).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={fieldFilter} onValueChange={v => { setFieldFilter(v); setPage(1); }}>
          <SelectTrigger className="h-9 w-[170px] text-xs"><SelectValue placeholder="All Fields" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Fields</SelectItem>
            {REQUIRED_FIELDS.map(f => <SelectItem key={f.key} value={f.key}>{f.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Candidate</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Role</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Missing Field</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Required</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Status</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Last Contact</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Score Impact</th>
                <th className="px-3 py-2.5 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((r, i) => {
                const sm = statusMeta[r.status];
                return (
                  <tr key={`${r.candidateId}-${r.fieldKey}-${i}`} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="px-3 py-2.5">
                      <span className="font-medium text-foreground">{r.candidateName}</span>
                      <p className="text-[10px] text-muted-foreground">{r.candidateId}</p>
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground">{r.role}</td>
                    <td className="px-3 py-2.5 text-foreground">{r.fieldLabel}</td>
                    <td className="px-3 py-2.5">
                      {r.required ? (
                        <Badge className="text-[9px] bg-destructive/10 text-destructive">Required</Badge>
                      ) : (
                        <Badge className="text-[9px] bg-muted text-muted-foreground">Optional</Badge>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge className={`text-[9px] ${sm.color}`}>
                        <sm.icon className="h-2.5 w-2.5 mr-1" />
                        {sm.label}
                      </Badge>
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground">{r.lastContactAt || "—"}</td>
                    <td className="px-3 py-2.5">
                      {r.required && r.status !== "verified" && r.status !== "not_applicable" ? (
                        <span className="text-destructive text-[10px] flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" /> Capped at 50
                        </span>
                      ) : (
                        <span className="text-accent text-[10px]">—</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1">
                        {r.status === "pending" && (
                          <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setActionDialog({ row: r, action: "request" })}>
                            <Send className="h-3 w-3 mr-1" /> Request
                          </Button>
                        )}
                        {r.status === "requested" && (
                          <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setActionDialog({ row: r, action: "request" })}>
                            <Send className="h-3 w-3 mr-1" /> Resend
                          </Button>
                        )}
                        {r.status === "received" && (
                          <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setActionDialog({ row: r, action: "verify" })}>
                            <CheckCircle2 className="h-3 w-3 mr-1" /> Verify
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setActionDialog({ row: r, action: "edit" })}>
                          <Edit2 className="h-3 w-3 mr-1" /> Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2" onClick={() => setActionDialog({ row: r, action: "na" })}>
                          <Ban className="h-3 w-3 mr-1" /> N/A
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <span className="text-[10px] text-muted-foreground">
            Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-7 w-7 p-0" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
              <ChevronLeft className="h-3 w-3" />
            </Button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
              <Button key={p} variant={page === p ? "default" : "outline"} size="sm" className="h-7 w-7 p-0 text-[10px]" onClick={() => setPage(p)}>{p}</Button>
            ))}
            <Button variant="outline" size="sm" className="h-7 w-7 p-0" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
              <ChevronRight className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>

      {/* Action Dialog */}
      <Dialog open={!!actionDialog} onOpenChange={() => setActionDialog(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm">
              {actionDialog?.action === "request" && "Request Information"}
              {actionDialog?.action === "verify" && "Verify Information"}
              {actionDialog?.action === "edit" && "Edit Value"}
              {actionDialog?.action === "na" && "Mark Not Applicable"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{actionDialog?.row.candidateName}</span> — {actionDialog?.row.fieldLabel}
            </p>

            {actionDialog?.action === "request" && (
              <>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Channel</label>
                  <Select defaultValue="portal">
                    <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="portal">Portal Form</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Template</label>
                  <Select defaultValue="default">
                    <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default Template</SelectItem>
                      <SelectItem value="urgent">Urgent Request</SelectItem>
                      <SelectItem value="friendly">Friendly Reminder</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {actionDialog?.action === "verify" && (
              <>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Verification Note</label>
                  <Textarea placeholder="Verified via..." className="text-xs h-16" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Evidence Source</label>
                  <Select defaultValue="portal">
                    <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cv">CV</SelectItem>
                      <SelectItem value="portal">Portal</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {actionDialog?.action === "edit" && (
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Value</label>
                <Input placeholder="Enter value..." className="h-8 text-xs" />
              </div>
            )}

            {actionDialog?.action === "na" && (
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Reason</label>
                <Textarea placeholder="Reason for marking as not applicable..." className="text-xs h-16" />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setActionDialog(null)}>Cancel</Button>
            <Button size="sm" onClick={() => setActionDialog(null)}>
              {actionDialog?.action === "request" ? "Send Request" : actionDialog?.action === "verify" ? "Mark Verified" : actionDialog?.action === "edit" ? "Save" : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
