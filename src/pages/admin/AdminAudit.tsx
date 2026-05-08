import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Download, Activity, Eye } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { auditLogs, type AuditEntry } from "@/data/adminMock/audit";

const severityBadge: Record<string, string> = {
  info: "bg-muted text-muted-foreground",
  warn: "bg-amber-500/10 text-amber-600",
  critical: "bg-destructive/10 text-destructive",
};

const PER_PAGE = 25;

export default function AdminAudit() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [actorFilter, setActorFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<AuditEntry | null>(null);

  const actors = [...new Set(auditLogs.map((l) => l.actor))];

  const filtered = auditLogs.filter((l) => {
    if (severityFilter !== "all" && l.severity !== severityFilter) return false;
    if (actorFilter !== "all" && l.actor !== actorFilter) return false;
    if (!search) return true;
    const s = search.toLowerCase();
    return l.action.includes(s) || l.entity.includes(s) || l.actor.toLowerCase().includes(s) || l.details.toLowerCase().includes(s);
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function exportCSV() {
    const header = "Timestamp,Actor,Action,Entity,Severity,Details\n";
    const rows = filtered.map((l) =>
      `"${new Date(l.timestamp).toLocaleString()}","${l.actor}","${l.action}","${l.entity}","${l.severity}","${l.details}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "audit-logs.csv"; a.click();
    URL.revokeObjectURL(url);
    toast({ title: "CSV exported", description: `${filtered.length} records exported` });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Audit & Compliance</h1>
          <p className="text-sm text-muted-foreground">Full audit log — {auditLogs.length} total events</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1" onClick={exportCSV}>
          <Download className="h-3 w-3" /> Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search action, entity, actor…" className="pl-9" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <Select value={severityFilter} onValueChange={(v) => { setSeverityFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Severity" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severity</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warn">Warning</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
        <Select value={actorFilter} onValueChange={(v) => { setActorFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Actor" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actors</SelectItem>
            {actors.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          {!paged.length ? (
            <p className="p-6 text-sm text-muted-foreground">No audit logs found</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead className="text-right">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((log) => (
                  <TableRow key={log.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setDetail(log)}>
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </TableCell>
                    <TableCell className="font-medium text-sm">{log.actor}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] capitalize">{log.action.replace(/_/g, " ")}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground capitalize">{log.entity}</TableCell>
                    <TableCell>
                      <Badge className={`text-[10px] ${severityBadge[log.severity]}`}>{log.severity}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm"><Eye className="h-3 w-3" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}</p>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</Button>
            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      <Sheet open={!!detail} onOpenChange={() => setDetail(null)}>
        <SheetContent className="w-[450px] sm:max-w-[450px]">
          <SheetHeader><SheetTitle>Audit Event Detail</SheetTitle></SheetHeader>
          {detail && (
            <div className="space-y-4 mt-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Timestamp</label>
                <p className="text-sm text-foreground">{new Date(detail.timestamp).toLocaleString()}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Actor</label>
                <p className="text-sm text-foreground">{detail.actor}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Action</label>
                <Badge variant="outline" className="capitalize">{detail.action.replace(/_/g, " ")}</Badge>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Entity</label>
                <p className="text-sm text-foreground capitalize">{detail.entity} ({detail.entityId})</p>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Severity</label>
                <Badge className={`${severityBadge[detail.severity]}`}>{detail.severity}</Badge>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground">Details</label>
                <p className="text-sm text-foreground">{detail.details}</p>
              </div>
              {detail.oldValue && (
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Before</label>
                  <pre className="bg-muted rounded p-2 text-[10px] overflow-auto">{detail.oldValue}</pre>
                </div>
              )}
              {detail.newValue && (
                <div>
                  <label className="text-xs font-medium text-muted-foreground">After</label>
                  <pre className="bg-muted rounded p-2 text-[10px] overflow-auto">{detail.newValue}</pre>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </motion.div>
  );
}
