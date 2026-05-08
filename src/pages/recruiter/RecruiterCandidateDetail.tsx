import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ScheduleInterviewModal from "@/components/recruiter/ScheduleInterviewModal";
import {
  ArrowLeft, Calendar, Download, StickyNote, Mail, Phone, MapPin, Briefcase,
  Clock, Shield, AlertTriangle, CheckCircle, FileText, Award, Brain,
  TrendingUp, Target, Sparkles, Info
} from "lucide-react";
import { getCandidateDetail } from "@/data/candidateDetailMock";
import { formatStatusLabel } from "@/lib/formatters";

const stageOrder = ["screening", "interview_1", "interview_2", "hr_round", "offer"] as const;
const stageLabels: Record<string, string> = {
  screening: "Screening", interview_1: "Round 1", interview_2: "Round 2",
  hr_round: "HR Round", offer: "Offer", rejected: "Rejected",
};

export default function RecruiterCandidateDetail() {
  const { candidateId } = useParams<{ candidateId: string }>();
  const navigate = useNavigate();
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [note, setNote] = useState("");

  const detail = candidateId ? getCandidateDetail(candidateId) : null;

  if (!detail) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <AlertTriangle className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-lg font-semibold text-foreground">Candidate Not Found</h2>
        <p className="text-sm text-muted-foreground">The candidate you're looking for doesn't exist.</p>
        <Button variant="outline" onClick={() => navigate("/app/recruiter/shortlist")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to AI Shortlist
        </Button>
      </div>
    );
  }

  const { candidate: c, aiExplanation: ai } = detail;
  const currentStageIdx = stageOrder.indexOf(c.stage as any);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate("/app/recruiter/shortlist")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-heading font-bold text-foreground">{c.name}</h1>
              <Badge variant="secondary" className="text-xs">{stageLabels[c.stage] || c.stage}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{c.role} · {c.id} · {c.source}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-center px-4">
            <p className="text-3xl font-bold text-accent">{c.aiScore}%</p>
            <p className="text-[10px] text-muted-foreground">AI Match</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setScheduleOpen(true)}>
            <Calendar className="h-4 w-4 mr-2" /> Schedule Interview
          </Button>
          <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-2" /> Resume</Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="ai-match">AI Match Explanation</TabsTrigger>
          <TabsTrigger value="interviews">Interview Timeline</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        {/* ── Overview ── */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            {/* Left: Contact & Experience */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Contact & Details</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> {c.email}</div>
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {detail.phone}</div>
                  <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> {detail.location}</div>
                  <div className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-muted-foreground" /> {c.experience} experience</div>
                  <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground" /> Notice: {c.noticePeriod}</div>
                  {c.salaryExpectation && <div className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-muted-foreground" /> {c.salaryExpectation}</div>}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Experience Summary</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground leading-relaxed">{detail.experienceSummary}</p></CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Top Skills</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {detail.topSkills.map(s => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><StickyNote className="h-4 w-4" /> Notes</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  <Textarea placeholder="Add a note about this candidate..." value={note} onChange={e => setNote(e.target.value)} rows={3} />
                  <Button size="sm" disabled={!note.trim()}>Save Note</Button>
                </CardContent>
              </Card>
            </div>

            {/* Right: Score Cards + Why Shortlisted + Stage */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <ScoreCard label="AI Match" value={c.aiScore} suffix="%" color="text-accent" />
                <ScoreCard label="Must-have Match" value={c.mustHaveMatch} suffix="%" color="text-primary" />
                <ScoreCard label="Heat Score" value={c.heatScore} suffix="%" color={c.heatScore >= 75 ? "text-accent" : "text-amber-500"} />
                <Card className="flex flex-col items-center justify-center p-4">
                  <Shield className={`h-5 w-5 mb-1 ${c.riskFlag ? "text-destructive" : "text-accent"}`} />
                  <p className="text-xs text-muted-foreground">Risk</p>
                  <p className={`text-sm font-semibold ${c.riskFlag ? "text-destructive" : "text-accent"}`}>
                    {c.riskFlag ? "Flagged" : "Clear"}
                  </p>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" /> Why Shortlisted</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {ai.whyShortlisted.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{r}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Stage Progress */}
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Stage Progress</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex items-center gap-1">
                    {stageOrder.map((s, i) => (
                      <div key={s} className="flex items-center gap-1 flex-1">
                        <div className={`h-8 flex-1 rounded-md flex items-center justify-center text-[10px] font-medium transition-colors ${
                          i <= currentStageIdx ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                        }`}>
                          {stageLabels[s]}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stage Update */}
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Update Stage</CardTitle></CardHeader>
                <CardContent>
                  <Select defaultValue={c.stage}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(stageLabels).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* ── AI Match Explanation ── */}
        <TabsContent value="ai-match">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><Brain className="h-4 w-4 text-accent" /> AI Summary</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground leading-relaxed">{ai.summary}</p></CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Skills Match ({ai.skillsMatch.percentage}%)</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-foreground mb-2">Matched Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {ai.skillsMatch.matched.map(s => <Badge key={s} className="bg-accent/10 text-accent text-xs">{s}</Badge>)}
                    </div>
                  </div>
                  {ai.skillsMatch.missing.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-foreground mb-2">Missing Must-haves</p>
                      <div className="flex flex-wrap gap-1">
                        {ai.skillsMatch.missing.map(s => <Badge key={s} variant="destructive" className="text-xs">{s}</Badge>)}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Experience Relevance</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Candidate Experience</span>
                    <span className="font-medium">{ai.experienceRelevance.years} years</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Required Experience</span>
                    <span className="font-medium">{ai.experienceRelevance.required} years</span>
                  </div>
                  <Progress value={ai.experienceRelevance.score} className="h-2" />
                  <p className="text-xs text-muted-foreground">Score: {ai.experienceRelevance.score}%</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Education & Certifications</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {ai.educationHighlights.map((e, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm"><Award className="h-4 w-4 text-accent" /> {e}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><Target className="h-4 w-4 text-accent" /> Score Formula</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { label: "Skills Match (40%)", value: ai.formula.skills },
                    { label: "Experience (25%)", value: ai.formula.experience },
                    { label: "Role Similarity (15%)", value: ai.formula.roleSimilarity },
                    { label: "Must-have Keywords (10%)", value: ai.formula.mustHaveKeywords },
                    { label: "Other Factors (10%)", value: ai.formula.other },
                  ].map(item => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-semibold text-foreground">{item.value}</span>
                      </div>
                      <Progress value={item.value * (100 / (c.aiScore * (parseInt(item.label.match(/\d+/)?.[0] || "10") / 100) || 1))} className="h-1.5" />
                    </div>
                  ))}
                  <div className="border-t pt-3 flex justify-between font-semibold text-sm">
                    <span>Total AI Score</span>
                    <span className="text-accent">{c.aiScore}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Role Similarity</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl font-bold text-foreground">{ai.roleSimilarity}%</div>
                    <Progress value={ai.roleSimilarity} className="flex-1 h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm">Keyword Matches</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {ai.keywordMatch.map(k => <Badge key={k} variant="outline" className="text-xs">{k}</Badge>)}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><Shield className="h-4 w-4" /> Risk Assessment</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ai.riskExplanation}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* ── Interview Timeline ── */}
        <TabsContent value="interviews">
          <div className="mt-4 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-semibold">Interviews</h3>
              <Button size="sm" onClick={() => setScheduleOpen(true)}>
                <Calendar className="h-4 w-4 mr-2" /> Schedule New Interview
              </Button>
            </div>
            {detail.interviews.length === 0 ? (
              <Card><CardContent className="py-8 text-center text-muted-foreground text-sm">No interviews scheduled yet.</CardContent></Card>
            ) : (
              detail.interviews.map(iv => (
                <Card key={iv.id}>
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm">{iv.roundName}</p>
                          <Badge variant={iv.status === "completed" ? "default" : iv.status === "scheduled" ? "secondary" : "destructive"} className="text-[10px]">
                            {formatStatusLabel(iv.status)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{iv.date} at {iv.time} · Interviewer: {iv.interviewer}</p>
                        {iv.notes && <p className="text-xs text-muted-foreground mt-1 italic">"{iv.notes}"</p>}
                      </div>
                      <div className="flex items-center gap-2">
                        {iv.score !== undefined && (
                          <Badge className="bg-accent/10 text-accent">{iv.score}/100</Badge>
                        )}
                        {iv.status === "scheduled" && (
                          <>
                            <Button variant="outline" size="sm" className="text-xs">Reschedule</Button>
                            <Button variant="ghost" size="sm" className="text-xs text-destructive">Cancel</Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* ── Assessments ── */}
        <TabsContent value="assessments">
          <div className="mt-4 space-y-4">
            {detail.assessments.map(a => (
              <Card key={a.id}>
                <CardContent className="py-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{a.title}</p>
                      <Badge variant="outline" className="text-[10px] mt-1">{a.type.replace(/_/g, " ")}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-accent">{a.score}/{a.maxScore}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{a.summary}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-medium text-foreground mb-1">Strengths</p>
                      <ul className="space-y-1">{a.strengths.map((s, i) => <li key={i} className="text-xs text-muted-foreground flex items-center gap-1"><CheckCircle className="h-3 w-3 text-accent" />{s}</li>)}</ul>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground mb-1">Improvements</p>
                      <ul className="space-y-1">{a.improvements.map((s, i) => <li key={i} className="text-xs text-muted-foreground flex items-center gap-1"><Info className="h-3 w-3 text-amber-500" />{s}</li>)}</ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ── Documents ── */}
        <TabsContent value="documents">
          <div className="mt-4 space-y-3">
            {detail.documents.map(doc => (
              <Card key={doc.id}>
                <CardContent className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">{doc.type.replace(/_/g, " ")} · {doc.size} · Uploaded {doc.uploadedAt}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <ScheduleInterviewModal open={scheduleOpen} onOpenChange={setScheduleOpen} candidate={c} />
    </motion.div>
  );
}

function ScoreCard({ label, value, suffix, color }: { label: string; value: number; suffix: string; color: string }) {
  return (
    <Card className="flex flex-col items-center justify-center p-4">
      <p className={`text-2xl font-bold ${color}`}>{value}{suffix}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </Card>
  );
}
