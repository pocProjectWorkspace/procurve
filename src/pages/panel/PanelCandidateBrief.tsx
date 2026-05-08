import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Brain, Target, AlertTriangle, Play, ClipboardCheck, ArrowLeft,
  CheckCircle2, XCircle, Lightbulb, User, Briefcase,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const mockBrief = {
  candidateName: "Ahmed Al-Farsi",
  role: "Senior React Developer",
  round: "Technical Round 1",
  experience: "7 years in frontend development. Led a team of 5 at TechCo Dubai. Built high-traffic fintech dashboards using React, TypeScript, and GraphQL.",
  topSkills: [
    { skill: "React/TypeScript", match: 92 },
    { skill: "System Design", match: 78 },
    { skill: "GraphQL", match: 85 },
  ],
  weakAreas: [
    { area: "CI/CD Pipeline Knowledge", detail: "Limited experience with GitHub Actions and Docker orchestration" },
    { area: "Cloud Architecture", detail: "Mostly on-prem experience, AWS exposure is basic" },
  ],
  psychometricSummary: {
    ambiguityTolerance: 72,
    ownership: 85,
    collaboration: 90,
    detailOrientation: 65,
    resilience: 78,
  },
  aiSuggestedFocus: [
    "Probe system design depth — ask to design a real-time notification system",
    "Assess CI/CD understanding — ask about deployment pipelines they've built",
    "Test leadership scenarios — how they handled conflict in cross-functional teams",
    "Explore cloud migration experience — any lift-and-shift or refactoring projects",
  ],
  previousRounds: [
    {
      round: "Screening",
      interviewer: "HR Team",
      score: 4.2,
      notes: "Strong communication. Clear articulation of past projects. Confident but not arrogant.",
    },
  ],
};

export default function PanelCandidateBrief() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="space-y-6 animate-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate("/app/panel/dashboard")}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Candidate Brief</h1>
          <p className="text-muted-foreground">{mockBrief.candidateName} · {mockBrief.role} · {mockBrief.round}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Experience Summary */}
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" /> Experience Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground leading-relaxed">{mockBrief.experience}</p>
            </CardContent>
          </Card>

          {/* Top Skills Match */}
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" /> Top 3 Skills Match
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockBrief.topSkills.map((s) => (
                <div key={s.skill} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-foreground">{s.skill}</span>
                    <span className={`font-bold ${s.match >= 80 ? "text-accent" : "text-gold"}`}>{s.match}%</span>
                  </div>
                  <Progress value={s.match} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Weak Areas */}
          <Card className="shadow-card border-destructive/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <XCircle className="h-4 w-4 text-destructive" /> Areas to Probe
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockBrief.weakAreas.map((w) => (
                <div key={w.area} className="p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                  <p className="text-sm font-medium text-foreground">{w.area}</p>
                  <p className="text-xs text-muted-foreground mt-1">{w.detail}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Previous Round Feedback */}
          {mockBrief.previousRounds.length > 0 && (
            <Card className="shadow-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Previous Round Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockBrief.previousRounds.map((r, i) => (
                  <div key={i} className="p-3 rounded-lg bg-muted/50">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-foreground">{r.round}</span>
                      <Badge variant="outline" className="text-xs">{r.interviewer} · Score: {r.score}/5</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{r.notes}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Action Buttons */}
          <Card className="shadow-card">
            <CardContent className="p-4 space-y-3">
              <Button className="w-full" onClick={() => navigate(`/app/panel/interview/${id}`)}>
                <Play className="h-4 w-4 mr-2" /> Start Interview
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate(`/app/panel/scorecard/${id}`)}>
                <ClipboardCheck className="h-4 w-4 mr-2" /> Open Scorecard
              </Button>
            </CardContent>
          </Card>

          {/* Psychometric Summary */}
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" /> Psychometric Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(mockBrief.psychometricSummary).map(([key, val]) => (
                <div key={key} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                    <span className="font-medium text-foreground">{val}%</span>
                  </div>
                  <Progress value={val} className="h-1.5" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Suggested Focus */}
          <Card className="shadow-card border-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-accent" /> AI Suggested Focus Areas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {mockBrief.aiSuggestedFocus.map((f, i) => (
                <div key={i} className="flex gap-2 text-xs">
                  <Target className="h-3 w-3 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">{f}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
