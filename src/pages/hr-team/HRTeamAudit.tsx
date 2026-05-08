import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Search, FileText, User, ChevronDown, ChevronRight,
  Activity, Shield, Clock, StickyNote
} from "lucide-react";
import { toast } from "sonner";

// ─── Mock HR-scoped audit events ────────────────────────────────────
const stages = ["Applied", "CV Uploaded", "Screened", "Interview R1", "HR Round", "Comp Recommendation", "Offer Draft", "Offer Sent", "Offer Accepted", "Docs Verified"];
const candidates = ["Aisha Khan", "Omar Rashid", "Fatima Noor", "Sara Ahmed", "Yousef Habib", "Hassan Zaidi", "Layla Mansour"];
const caseIds = ["HC-001", "HC-002", "HC-003", "HC-004", "HC-005", "HC-006", "HC-007"];

function generateHRLogs(count: number) {
  const logs = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const idx = i % candidates.length;
    const stageIdx = Math.min(Math.floor(Math.random() * stages.length), stages.length - 1);
    logs.push({
      id: crypto.randomUUID(),
      case_id: caseIds[idx],
      candidate: candidates[idx],
      event: stages[stageIdx],
      detail: `Stage moved to "${stages[stageIdx]}"`,
      performed_by: ["HR Admin", "Recruiter", "HR Team"][Math.floor(Math.random() * 3)],
      created_at: new Date(now - i * 1000 * 60 * (10 + Math.random() * 120)).toISOString(),
    });
  }
  return logs;
}

const mockLogs = generateHRLogs(80);

export default function HRTeamAudit() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [noteOpen, setNoteOpen] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  const filtered = useMemo(() =>
    mockLogs.filter(l =>
      !search || l.candidate.toLowerCase().includes(search.toLowerCase()) || l.case_id.toLowerCase().includes(search.toLowerCase())
    ), [search]);

  const grouped = useMemo(() => {
    const map: Record<string, typeof mockLogs> = {};
    filtered.forEach(l => {
      if (!map[l.case_id]) map[l.case_id] = [];
      map[l.case_id].push(l);
    });
    return map;
  }, [filtered]);

  const handleSaveNote = (caseId: string) => {
    if (!noteText.trim()) return;
    toast.success(`Audit note saved for ${caseId}`);
    setNoteText("");
    setNoteOpen(null);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Case Audit Trail</h1>
        <p className="text-sm text-muted-foreground">View audit history for your assigned HR cases</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Cases Tracked", value: Object.keys(grouped).length, icon: FileText, color: "text-primary" },
          { label: "Total Events", value: filtered.length, icon: Activity, color: "text-accent" },
          { label: "Audit Notes", value: 3, icon: StickyNote, color: "text-amber-500" },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <s.icon className={`h-5 w-5 ${s.color}`} />
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by candidate or case ID…" className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Grouped by case */}
      <div className="space-y-4">
        {Object.entries(grouped).map(([caseId, logs]) => (
          <Collapsible key={caseId} open={expanded === caseId} onOpenChange={() => setExpanded(expanded === caseId ? null : caseId)}>
            <Card>
              <CollapsibleTrigger className="w-full">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {expanded === caseId ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    <div>
                      <p className="text-sm font-semibold text-foreground">{caseId} — {logs[0].candidate}</p>
                      <p className="text-xs text-muted-foreground">{logs.length} events</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">{logs[0].event}</Badge>
                </CardContent>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <div className="px-4 pb-4 space-y-2">
                  {/* Timeline */}
                  <div className="border-l-2 border-border ml-4 space-y-3 pl-4">
                    {logs.map(log => (
                      <div key={log.id} className="relative">
                        <div className="absolute -left-[22px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-xs font-medium text-foreground">{log.event}</p>
                            <p className="text-[10px] text-muted-foreground">{log.detail}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-[10px] text-muted-foreground">{log.performed_by}</span>
                            </div>
                          </div>
                          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                            {new Date(log.created_at).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Audit Note */}
                  {noteOpen === caseId ? (
                    <div className="mt-3 space-y-2">
                      <Textarea placeholder="Enter audit note…" value={noteText} onChange={e => setNoteText(e.target.value)} rows={3} />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleSaveNote(caseId)}>Save Note</Button>
                        <Button size="sm" variant="ghost" onClick={() => setNoteOpen(null)}>Cancel</Button>
                      </div>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" className="mt-2 gap-1.5" onClick={() => setNoteOpen(caseId)}>
                      <StickyNote className="h-3.5 w-3.5" /> Add Audit Note
                    </Button>
                  )}
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        ))}
      </div>
    </motion.div>
  );
}
