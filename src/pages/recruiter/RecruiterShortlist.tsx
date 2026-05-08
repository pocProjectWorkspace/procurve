import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Sparkles, ArrowUpRight, Calendar, MailWarning, AlertTriangle,
  ChevronLeft, ChevronRight, Trophy, Medal, Award, Info
} from "lucide-react";
import { recruiterCandidates, recruiterKPIs, type RecruiterCandidate } from "@/data/recruiterMockData";
import { getCandidateDetail } from "@/data/candidateDetailMock";
import ScheduleInterviewModal from "@/components/recruiter/ScheduleInterviewModal";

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

const PAGE_SIZE = 10;
const THRESHOLD = recruiterKPIs.threshold;

type Tier = "platinum" | "gold" | "silver";

function tierFilter(c: RecruiterCandidate, tier: Tier): boolean {
  if (c.stage === "rejected") return false;
  if (tier === "platinum") return c.aiScore >= 90;
  if (tier === "gold") return c.aiScore >= 75 && c.aiScore < 90;
  return c.aiScore >= 60 && c.aiScore < 75;
}

const tierMeta: Record<Tier, { label: string; icon: any; color: string }> = {
  platinum: { label: "Excellent Match (90+)", icon: Trophy, color: "text-accent" },
  gold: { label: "Good Match (75–89)", icon: Medal, color: "text-amber-500" },
  silver: { label: "Partial Match (60–74)", icon: Award, color: "text-muted-foreground" },
};

export default function RecruiterShortlist() {
  const navigate = useNavigate();
  const [tier, setTier] = useState<Tier>("platinum");
  const [page, setPage] = useState(1);
  const [scheduleCandidate, setScheduleCandidate] = useState<RecruiterCandidate | null>(null);
  const [scorePopover, setScorePopover] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return recruiterCandidates
      .filter(c => tierFilter(c, tier))
      .sort((a, b) => b.aiScore - a.aiScore);
  }, [tier]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const platCount = recruiterCandidates.filter(c => tierFilter(c, "platinum")).length;
  const goldCount = recruiterCandidates.filter(c => tierFilter(c, "gold")).length;
  const silverCount = recruiterCandidates.filter(c => tierFilter(c, "silver")).length;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-accent" />
        <h2 className="text-lg font-semibold text-foreground">AI Shortlist</h2>
        <Badge variant="secondary" className="text-xs">Threshold: {THRESHOLD}%</Badge>
      </div>

      {/* Tier summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {(["platinum", "gold", "silver"] as Tier[]).map(t => {
          const m = tierMeta[t];
          const count = t === "platinum" ? platCount : t === "gold" ? goldCount : silverCount;
          return (
            <div key={t} className={`rounded-xl border border-border bg-card shadow-card p-4 cursor-pointer transition-colors ${tier === t ? "ring-2 ring-accent" : ""}`} onClick={() => { setTier(t); setPage(1); }}>
              <div className="flex items-center gap-2 mb-2">
                <m.icon className={`h-4 w-4 ${m.color}`} />
                <span className="text-xs font-medium text-foreground">{m.label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{count}</p>
              <p className="text-[10px] text-muted-foreground">candidates</p>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">#</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Candidate</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Role</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">AI Score</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Must-have</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Notice</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Stage</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Heat Score</th>
                <th className="text-left px-3 py-2.5 font-medium text-muted-foreground">Risk</th>
                <th className="px-3 py-2.5 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((c, i) => {
                const detail = getCandidateDetail(c.id);
                return (
                  <tr key={c.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="px-3 py-2.5 text-muted-foreground">{(page - 1) * PAGE_SIZE + i + 1}</td>
                    <td className="px-3 py-2.5">
                      <span className="font-medium text-foreground">{c.name}</span>
                      <p className="text-[10px] text-muted-foreground">{c.id} · {c.source}</p>
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground">{c.role}</td>
                    <td className="px-3 py-2.5">
                      <Popover open={scorePopover === c.id} onOpenChange={(open) => setScorePopover(open ? c.id : null)}>
                        <PopoverTrigger asChild>
                          <button className="flex items-center gap-1.5 hover:opacity-80 cursor-pointer">
                            <span className="font-bold text-accent">{c.aiScore}%</span>
                            <Progress value={c.aiScore} className="h-1 w-12" />
                            <Info className="h-3 w-3 text-muted-foreground" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-72 p-3" align="start">
                          {detail && (
                            <div className="space-y-2">
                              <p className="text-xs font-semibold text-foreground">AI Match Breakdown</p>
                              <p className="text-[11px] text-muted-foreground leading-relaxed">{detail.aiExplanation.summary}</p>
                              <div className="space-y-1.5 pt-1">
                                {[
                                  { label: "Skills Match (40%)", value: detail.aiExplanation.formula.skills },
                                  { label: "Experience (25%)", value: detail.aiExplanation.formula.experience },
                                  { label: "Role Similarity (15%)", value: detail.aiExplanation.formula.roleSimilarity },
                                  { label: "Must-have Keywords (10%)", value: detail.aiExplanation.formula.mustHaveKeywords },
                                  { label: "Other (10%)", value: detail.aiExplanation.formula.other },
                                ].map(item => (
                                  <div key={item.label} className="flex justify-between text-[10px]">
                                    <span className="text-muted-foreground">{item.label}</span>
                                    <span className="font-semibold">{item.value}</span>
                                  </div>
                                ))}
                                <div className="border-t pt-1 flex justify-between text-xs font-semibold">
                                  <span>Total</span>
                                  <span className="text-accent">{c.aiScore}%</span>
                                </div>
                              </div>
                              <div className="pt-1">
                                <p className="text-[10px] font-medium text-foreground mb-1">Matched Skills</p>
                                <div className="flex flex-wrap gap-1">
                                  {detail.aiExplanation.skillsMatch.matched.slice(0, 5).map(s => (
                                    <Badge key={s} className="text-[9px] bg-accent/10 text-accent">{s}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </PopoverContent>
                      </Popover>
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground">{c.mustHaveMatch}%</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{c.noticePeriod}</td>
                    <td className="px-3 py-2.5">
                      <Badge className={`text-[9px] ${stageColor[c.stage]}`}>{stageLabel[c.stage]}</Badge>
                    </td>
                    <td className="px-3 py-2.5">
                      <Popover>
                        <PopoverTrigger asChild>
                          <button className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                            <span className={`text-xs font-medium ${c.heatScore >= 75 ? "text-accent" : c.heatScore >= 50 ? "text-amber-500" : "text-muted-foreground"}`}>
                              {c.heatScore}%
                            </span>
                            <Info className="h-3 w-3 text-muted-foreground" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-56 p-3" align="start">
                          {detail && (
                            <div className="space-y-2">
                              <p className="text-xs font-semibold text-foreground">Heat Score Breakdown</p>
                              {[
                                { label: "Engagement", value: detail.heatScoreExplanation.engagement },
                                { label: "Skill Density", value: detail.heatScoreExplanation.skillDensity },
                                { label: "Resume Clarity", value: detail.heatScoreExplanation.resumeClarity },
                              ].map(item => (
                                <div key={item.label} className="flex justify-between text-[11px]">
                                  <span className="text-muted-foreground">{item.label}</span>
                                  <span className="font-medium">{item.value}%</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </PopoverContent>
                      </Popover>
                    </td>
                    <td className="px-3 py-2.5">
                      {c.riskFlag ? (
                        <span className="flex items-center gap-1 text-destructive text-[10px]">
                          <AlertTriangle className="h-3 w-3" /> {c.riskFlag.split(" ").slice(0, 3).join(" ")}
                        </span>
                      ) : c.missingInfo ? (
                        <span className="text-amber-600 text-[10px]">Score capped</span>
                      ) : (
                        <span className="text-accent text-[10px]">Clear</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="Schedule Interview" onClick={() => setScheduleCandidate(c)}>
                          <Calendar className="h-3 w-3 text-primary" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="View Candidate Detail" onClick={() => navigate(`/app/recruiter/candidates/${c.id}`)}>
                          <ArrowUpRight className="h-3 w-3 text-accent" />
                        </Button>
                        {c.missingInfo && <Button variant="ghost" size="sm" className="h-6 w-6 p-0" title="Request Info"><MailWarning className="h-3 w-3 text-amber-500" /></Button>}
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

      {/* Schedule Interview Modal */}
      <ScheduleInterviewModal
        open={!!scheduleCandidate}
        onOpenChange={(open) => { if (!open) setScheduleCandidate(null); }}
        candidate={scheduleCandidate}
      />
    </motion.div>
  );
}
