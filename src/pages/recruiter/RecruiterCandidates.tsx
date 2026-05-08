import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Users, Search, ArrowUpRight,
  XCircle, MailWarning, Eye
} from "lucide-react";
import { recruiterCandidates, recruiterRequisitions, type RecruiterCandidate } from "@/data/recruiterMockData";
import { formatStatusLabel } from "@/lib/formatters";

const stageLabel: Record<string, string> = {
  screening: "Screening", interview_1: "Round 1", interview_2: "Round 2",
  hr_round: "HR Round", offer: "Offer", rejected: "Rejected",
};
const stageColor: Record<string, string> = {
  screening: "bg-muted text-muted-foreground",
  interview_1: "bg-primary/10 text-primary",
  interview_2: "bg-accent/10 text-accent",
  hr_round: "bg-amber-500/10 text-amber-600",
  offer: "bg-accent/10 text-accent",
  rejected: "bg-destructive/10 text-destructive",
};

export default function RecruiterCandidates() {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");

  const sources = [...new Set(recruiterCandidates.map(c => c.source))];

  const filtered = useMemo(() => {
    return recruiterCandidates
      .filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase()))
      .filter(c => stageFilter === "all" || c.stage === stageFilter)
      .filter(c => sourceFilter === "all" || c.source === sourceFilter)
      .sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());
  }, [search, stageFilter, sourceFilter]);

  // Group candidates by role (requisition)
  const grouped = useMemo(() => {
    const map: Record<string, RecruiterCandidate[]> = {};
    filtered.forEach(c => {
      if (!map[c.role]) map[c.role] = [];
      map[c.role].push(c);
    });
    return Object.entries(map).sort((a, b) => b[1].length - a[1].length);
  }, [filtered]);

  const reqStatusMap = Object.fromEntries(recruiterRequisitions.map(r => [r.title, r.status]));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">All Candidates</h2>
          <Badge variant="secondary" className="text-xs">{filtered.length}</Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search by name or ID..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 h-9 text-xs" />
        </div>
        <Select value={stageFilter} onValueChange={setStageFilter}>
          <SelectTrigger className="h-9 w-[140px] text-xs"><SelectValue placeholder="All Stages" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stages</SelectItem>
            {Object.entries(stageLabel).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sourceFilter} onValueChange={setSourceFilter}>
          <SelectTrigger className="h-9 w-[140px] text-xs"><SelectValue placeholder="All Sources" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            {sources.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Grouped by Requisition */}
      {grouped.length === 0 ? (
        <div className="rounded-xl border border-border bg-card shadow-card p-10 text-center">
          <p className="text-sm text-muted-foreground">No candidates match your filters</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => { setSearch(""); setStageFilter("all"); setSourceFilter("all"); }}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <Accordion type="multiple" defaultValue={grouped.map(([role]) => role)} className="space-y-2">
          {grouped.map(([role, candidates]) => (
            <AccordionItem key={role} value={role} className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center gap-3 flex-1 text-left">
                  <span className="text-sm font-semibold text-foreground">{role}</span>
                  <Badge variant="secondary" className="text-[10px]">{candidates.length} candidates</Badge>
                  {reqStatusMap[role] && (
                    <Badge className="text-[10px] bg-muted text-muted-foreground">{formatStatusLabel(reqStatusMap[role])}</Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-0 pb-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-t border-border bg-muted/30">
                        <th className="text-left px-3 py-2 font-medium text-muted-foreground">Candidate</th>
                        <th className="text-left px-3 py-2 font-medium text-muted-foreground">Stage</th>
                        <th className="text-left px-3 py-2 font-medium text-muted-foreground">AI Score</th>
                        <th className="text-left px-3 py-2 font-medium text-muted-foreground">Source</th>
                        <th className="text-left px-3 py-2 font-medium text-muted-foreground">Missing Info</th>
                        <th className="px-3 py-2 font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {candidates.map(c => (
                        <tr key={c.id} className="border-t border-border hover:bg-muted/20 transition-colors">
                          <td className="px-3 py-2.5">
                            <span className="font-medium text-foreground">{c.name}</span>
                            <p className="text-[10px] text-muted-foreground">{c.id} · {c.experience}</p>
                          </td>
                          <td className="px-3 py-2.5">
                            <Badge className={`text-[9px] ${stageColor[c.stage]}`}>{stageLabel[c.stage]}</Badge>
                          </td>
                          <td className="px-3 py-2.5">
                            <span className={`font-bold ${c.aiScore >= 85 ? "text-accent" : c.aiScore >= 75 ? "text-foreground" : "text-muted-foreground"}`}>
                              {c.aiScore}%
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-muted-foreground">{c.source}</td>
                          <td className="px-3 py-2.5">
                            {c.missingInfo ? (
                              <Badge className="text-[9px] bg-amber-500/10 text-amber-600">{c.missingInfo}</Badge>
                            ) : (
                              <span className="text-accent text-[10px]">Complete</span>
                            )}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="View Profile"><Eye className="h-3 w-3" /></Button>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="Move Stage"><ArrowUpRight className="h-3 w-3 text-accent" /></Button>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="Reject"><XCircle className="h-3 w-3 text-destructive" /></Button>
                              {c.missingInfo && <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="Request Info"><MailWarning className="h-3 w-3 text-amber-500" /></Button>}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </motion.div>
  );
}
