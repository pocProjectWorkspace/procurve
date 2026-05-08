import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ownerRequisitions } from "@/data/ownerMockData";
import { mockCandidates } from "@/data/mockData";
import { formatStatusLabel, formatTierLabel, getTierColor } from "@/lib/formatters";
import { ArrowLeft, Users, Eye, Brain, BarChart3, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

// Mock psychometric data per candidate
function mockPsychometricData(candidateId: string) {
  const seed = candidateId.charCodeAt(1) + candidateId.charCodeAt(2);
  const traits = [
    { trait: "Communication", score: 40 + (seed * 7) % 55 },
    { trait: "Reliability", score: 45 + (seed * 11) % 50 },
    { trait: "Teamwork", score: 50 + (seed * 3) % 45 },
    { trait: "Adaptability", score: 35 + (seed * 13) % 60 },
    { trait: "Leadership", score: 30 + (seed * 5) % 65 },
  ];
  return traits;
}

export default function OwnerRequisitionDetail() {
  const { requisitionId } = useParams<{ requisitionId: string }>();
  const navigate = useNavigate();
  const [clarificationOpen, setClarificationOpen] = useState(false);

  const req = ownerRequisitions.find(r => r.id === requisitionId);
  if (!req) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <p className="text-muted-foreground">Requisition not found</p>
        <Button variant="outline" onClick={() => navigate("/app/owner/requisitions")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Requisitions
        </Button>
      </div>
    );
  }

  // Match candidates by role title
  const candidates = mockCandidates.filter(c =>
    c.role.toLowerCase().includes(req.roleTitle.toLowerCase().split(" ")[0].toLowerCase())
  );

  // Aggregate psychometric data
  const assessedCandidates = candidates.filter(c => c.stage !== "applied");
  const allTraits: Record<string, number[]> = {};
  assessedCandidates.forEach(c => {
    const traits = mockPsychometricData(c.id);
    traits.forEach(t => {
      if (!allTraits[t.trait]) allTraits[t.trait] = [];
      allTraits[t.trait].push(t.score);
    });
  });
  const avgTraits = Object.entries(allTraits).map(([trait, scores]) => ({
    trait,
    avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
  }));
  const sortedTraits = [...avgTraits].sort((a, b) => b.avg - a.avg);
  const topStrengths = sortedTraits.slice(0, 2);
  const topRisks = sortedTraits.slice(-2).reverse();

  return (
    <div className="space-y-6 animate-in">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate("/app/owner/requisitions")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-foreground">{req.roleTitle}</h1>
          <p className="text-sm text-muted-foreground">{req.reqId} · {req.department} · {formatStatusLabel(req.status)}</p>
        </div>
        <Badge className="ml-auto">{formatStatusLabel(req.status)}</Badge>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{candidates.length}</p>
            <p className="text-xs text-muted-foreground">Total Candidates</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{req.healthScore}%</p>
            <p className="text-xs text-muted-foreground">Health Score</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{req.difficulty}</p>
            <p className="text-xs text-muted-foreground">Difficulty</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{assessedCandidates.length}</p>
            <p className="text-xs text-muted-foreground">Assessed</p>
          </CardContent>
        </Card>
      </div>

      {/* Aggregated Psychometric Insights */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Brain className="h-4 w-4 text-accent" /> Aggregated Psychometric Insights
            <Badge variant="secondary" className="text-[10px] ml-auto">n = {assessedCandidates.length} assessed</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {avgTraits.length > 0 ? (
            <>
              <div className="grid grid-cols-5 gap-3">
                {avgTraits.map(t => (
                  <div key={t.trait} className="text-center space-y-1">
                    <p className="text-xs text-muted-foreground">{t.trait}</p>
                    <Progress value={t.avg} className="h-2" />
                    <p className="text-sm font-bold text-foreground">{t.avg}%</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div className="rounded-lg bg-accent/5 p-3">
                  <p className="text-xs font-semibold text-accent mb-1">Top Strengths</p>
                  {topStrengths.map(s => (
                    <p key={s.trait} className="text-xs text-foreground">• {s.trait} ({s.avg}%)</p>
                  ))}
                </div>
                <div className="rounded-lg bg-destructive/5 p-3">
                  <p className="text-xs font-semibold text-destructive mb-1">Key Risks</p>
                  {topRisks.map(s => (
                    <p key={s.trait} className="text-xs text-foreground">• {s.trait} ({s.avg}%)</p>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No psychometric assessments available yet.</p>
          )}
        </CardContent>
      </Card>

      {/* Pending Business Clarification */}
      <Card className="shadow-card border-amber-500/20">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Pending Business Clarification</p>
            <p className="text-xs text-muted-foreground">Some psychometric insights require further business context to finalize interpretation.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setClarificationOpen(true)}>
            <MessageSquare className="h-4 w-4 mr-2" /> Request Clarification
          </Button>
        </CardContent>
      </Card>

      {/* Candidates List */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Users className="h-4 w-4 text-accent" /> Candidates ({candidates.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {candidates.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">No candidates for this requisition yet.</p>
          ) : (
            <div className="space-y-2">
              {candidates.map(c => {
                const psych = mockPsychometricData(c.id);
                const hasAssessment = c.stage !== "applied";
                return (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">
                        {c.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{c.name}</p>
                        <p className="text-[10px] text-muted-foreground">{c.id} · {formatStatusLabel(c.stage)} · {c.experience}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className={`text-sm font-bold ${getTierColor(c.tier)}`}>{c.score}</p>
                        <p className="text-[10px] text-muted-foreground">{formatTierLabel(c.tier)}</p>
                      </div>
                      <Badge className={c.stage === "rejected" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"}>
                        {formatStatusLabel(c.stage)}
                      </Badge>
                      {hasAssessment ? (
                        <Button variant="outline" size="sm" className="text-xs" onClick={() => navigate(`/app/owner/assessment/${c.id}`)}>
                          <Eye className="h-3 w-3 mr-1" /> View Assessment
                        </Button>
                      ) : (
                        <Badge variant="secondary" className="text-[10px]">Assessment pending</Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Clarification Modal */}
      <Dialog open={clarificationOpen} onOpenChange={setClarificationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Business Clarification</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Describe what additional business context is needed for psychometric interpretation.</p>
            <Textarea placeholder="E.g., How should leadership expectation be weighted for this role?..." className="min-h-[100px]" />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setClarificationOpen(false)}>Cancel</Button>
              <Button className="bg-accent text-accent-foreground" onClick={() => setClarificationOpen(false)}>Send Request</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
