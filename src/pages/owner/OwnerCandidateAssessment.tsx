import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { mockCandidates } from "@/data/mockData";
import { formatStatusLabel, formatTierLabel, getTierColor } from "@/lib/formatters";
import { ArrowLeft, Brain, AlertTriangle, MessageSquare, BarChart3, Shield } from "lucide-react";

function seededRand(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function getAssessmentData(candidateId: string) {
  const idx = parseInt(candidateId.replace(/\D/g, ""), 10) || 1;
  const rand = seededRand(idx * 31);

  const technical = Math.floor(rand() * 30) + 60;
  const communication = Math.floor(rand() * 35) + 55;
  const culturalFit = Math.floor(rand() * 25) + 65;
  const problemSolving = Math.floor(rand() * 30) + 60;
  const weightedTotal = Math.round(technical * 0.35 + communication * 0.2 + culturalFit * 0.2 + problemSolving * 0.25);

  const strengths = [
    "Strong technical fundamentals in core stack",
    "Clear and structured communication style",
    "Demonstrates ownership mindset in past projects",
    "Good cross-functional collaboration history",
  ].slice(0, Math.floor(rand() * 2) + 2);

  const improvements = [
    "Needs improvement in system design at scale",
    "Limited experience with distributed architectures",
    "Could benefit from stronger data modeling skills",
  ].slice(0, Math.floor(rand() * 2) + 1);

  const noticePeriods = ["Immediate", "15 days", "30 days", "60 days", "90 days"];
  const noticePeriod = noticePeriods[Math.floor(rand() * noticePeriods.length)];
  const salaryAligned = rand() > 0.4;
  const stableCareer = rand() > 0.3;

  const recommendations = ["Proceed", "Hold", "Reject"] as const;
  const recommendation = recommendations[Math.floor(rand() * 2)]; // bias towards Proceed/Hold

  const panelComments = [
    "Technically strong but requires mentorship in architecture.",
    "Good cultural fit, demonstrated strong communication during panel round.",
    "Solid problem-solving approach, think-aloud style appreciated by panel.",
    "Would benefit from more exposure to production-scale systems.",
  ];
  const selectedComment = panelComments[Math.floor(rand() * panelComments.length)];

  return {
    scores: { technical, communication, culturalFit, problemSolving, weightedTotal },
    strengths,
    improvements,
    recommendation,
    risks: { noticePeriod, salaryAligned, stableCareer },
    panelComment: selectedComment,
  };
}

function getMatchLabel(score: number): { label: string; color: string } {
  if (score >= 85) return { label: "Excellent Match", color: "bg-accent/10 text-accent" };
  if (score >= 70) return { label: "Good Match", color: "bg-amber-500/10 text-amber-600" };
  if (score >= 55) return { label: "Partial Match", color: "bg-orange-500/10 text-orange-600" };
  return { label: "Low Match", color: "bg-destructive/10 text-destructive" };
}

export default function OwnerCandidateAssessment() {
  const { candidateId } = useParams<{ candidateId: string }>();
  const navigate = useNavigate();

  const candidate = mockCandidates.find(c => c.id === candidateId);

  if (!candidate) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <p className="text-muted-foreground">Candidate not found</p>
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Go Back
        </Button>
      </div>
    );
  }

  const data = getAssessmentData(candidate.id);
  const match = getMatchLabel(data.scores.weightedTotal);

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">{candidate.name}</h1>
          <p className="text-sm text-muted-foreground">{candidate.role} · {candidate.id}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-3xl font-bold text-foreground">{data.scores.weightedTotal}%</p>
            <p className="text-xs text-muted-foreground">Overall Score</p>
          </div>
          <Badge className={match.color}>{match.label}</Badge>
          <Badge variant={candidate.stage === "rejected" ? "destructive" : "secondary"}>
            {formatStatusLabel(candidate.stage)}
          </Badge>
        </div>
      </div>

      {/* Score Breakdown */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-accent" /> Score Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Technical Skills", value: data.scores.technical, weight: "35%" },
            { label: "Communication", value: data.scores.communication, weight: "20%" },
            { label: "Cultural Fit", value: data.scores.culturalFit, weight: "20%" },
            { label: "Problem Solving", value: data.scores.problemSolving, weight: "25%" },
          ].map(item => (
            <div key={item.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{item.label} <span className="text-muted-foreground/60">({item.weight})</span></span>
                <span className="font-semibold text-foreground">{item.value}%</span>
              </div>
              <Progress value={item.value} className="h-2" />
            </div>
          ))}
          <div className="pt-2 border-t border-border flex justify-between items-center">
            <span className="text-sm font-semibold text-foreground">Total Weighted Score</span>
            <span className="text-lg font-bold text-accent">{data.scores.weightedTotal}%</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* AI Summary */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Brain className="h-4 w-4 text-accent" /> AI Insight Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-accent mb-1">Strengths</p>
              {data.strengths.map((s, i) => (
                <p key={i} className="text-xs text-foreground">• {s}</p>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-600 mb-1">Improvement Areas</p>
              {data.improvements.map((s, i) => (
                <p key={i} className="text-xs text-foreground">• {s}</p>
              ))}
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">Hiring Recommendation</p>
              <Badge className={
                data.recommendation === "Proceed" ? "bg-accent/10 text-accent" :
                data.recommendation === "Hold" ? "bg-amber-500/10 text-amber-600" :
                "bg-destructive/10 text-destructive"
              }>
                {data.recommendation}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Risk Indicators */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" /> Risk Indicators
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-xs text-muted-foreground">Notice Period</span>
              <Badge variant="outline">{data.risks.noticePeriod}</Badge>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-xs text-muted-foreground">Salary Alignment</span>
              <Badge className={data.risks.salaryAligned ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive"}>
                {data.risks.salaryAligned ? "Within Budget" : "Above Budget"}
              </Badge>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-xs text-muted-foreground">Career Stability</span>
              <Badge className={data.risks.stableCareer ? "bg-accent/10 text-accent" : "bg-amber-500/10 text-amber-600"}>
                {data.risks.stableCareer ? "Stable" : "Frequent Moves"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Panel Comments */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-accent" /> Panel Feedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <p className="text-sm text-foreground italic">"{data.panelComment}"</p>
            <p className="text-xs text-muted-foreground mt-2">— Interview Panel</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
