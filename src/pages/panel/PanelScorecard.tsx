import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft, ClipboardCheck, CheckCircle2, Star, Brain,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const criteria = [
  { key: "technical", label: "Technical Skills", description: "Depth & breadth of technical knowledge relevant to the role" },
  { key: "problemSolving", label: "Problem Solving", description: "Analytical thinking, structured reasoning, approach to challenges" },
  { key: "communication", label: "Communication", description: "Clarity, articulation, ability to explain complex topics" },
  { key: "roleFit", label: "Role Fit", description: "Alignment with specific role requirements and expectations" },
  { key: "cultureFit", label: "Culture Fit", description: "Alignment with company values, team dynamics, collaboration style" },
];

const recommendations = [
  { value: "strong_yes", label: "Strong Yes", color: "bg-accent/20 text-accent border-accent/30" },
  { value: "yes", label: "Yes", color: "bg-primary/10 text-primary border-primary/30" },
  { value: "hold", label: "Hold", color: "bg-gold/20 text-foreground border-gold/30" },
  { value: "no", label: "No", color: "bg-destructive/10 text-destructive border-destructive/30" },
];

export default function PanelScorecard() {
  const navigate = useNavigate();
  const { interviewId } = useParams();
  const [scores, setScores] = useState<Record<string, number>>({});
  const [recommendation, setRecommendation] = useState("");
  const [strengths, setStrengths] = useState("");
  const [concerns, setConcerns] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleScoreChange = (key: string, value: number) => {
    setScores(prev => ({ ...prev, [key]: value }));
  };

  const allScored = criteria.every(c => scores[c.key] !== undefined);
  const canSubmit = allScored && recommendation && notes.trim().length > 0;

  const avgScore = allScored
    ? (Object.values(scores).reduce((a, b) => a + b, 0) / criteria.length).toFixed(1)
    : "—";

  const handleSubmit = async () => {
    if (!canSubmit) { toast.error("Complete all required fields"); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success("Feedback submitted — recruiter and HR notified");
    setSubmitting(false);
    navigate("/app/panel/dashboard");
  };

  return (
    <div className="space-y-6 animate-in max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Advanced Scorecard</h1>
          <p className="text-muted-foreground text-sm">Ahmed Al-Farsi · Senior React Developer · Technical Round 1</p>
        </div>
      </div>

      {/* Scoring */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Star className="h-4 w-4 text-gold" /> Score Each Criterion (1–5)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {criteria.map(c => (
            <div key={c.key} className="space-y-2">
              <div>
                <Label className="text-sm font-medium text-foreground">{c.label}</Label>
                <p className="text-xs text-muted-foreground">{c.description}</p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(val => (
                  <button key={val} onClick={() => handleScoreChange(c.key, val)}
                    className={`h-10 w-10 rounded-lg border text-sm font-bold transition-all ${
                      scores[c.key] === val
                        ? "bg-primary text-primary-foreground border-primary shadow-md scale-110"
                        : "bg-muted/50 text-foreground border-border hover:bg-muted hover:border-primary/50"
                    }`}>{val}</button>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Strengths & Concerns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea value={strengths} onChange={e => setStrengths(e.target.value)}
              placeholder="Key strengths observed..." className="min-h-[100px]" />
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2 text-destructive">
              Concerns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea value={concerns} onChange={e => setConcerns(e.target.value)}
              placeholder="Areas of concern..." className="min-h-[100px]" />
          </CardContent>
        </Card>
      </div>

      {/* Recommendation */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-primary" /> Overall Recommendation <span className="text-destructive">*</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {recommendations.map(r => (
              <button key={r.value} onClick={() => setRecommendation(r.value)}
                className={`p-3 rounded-lg border text-sm font-semibold text-center transition-all ${
                  recommendation === r.value
                    ? `${r.color} ring-2 ring-offset-2 ring-primary/30 scale-105`
                    : "bg-muted/50 text-foreground border-border hover:bg-muted"
                }`}>{r.label}</button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Detailed Notes <span className="text-destructive">*</span></CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea value={notes} onChange={e => setNotes(e.target.value)}
            placeholder="Provide detailed feedback. This is mandatory."
            className="min-h-[150px]" />
          {notes.trim().length === 0 && (
            <p className="text-xs text-destructive mt-1">Notes are mandatory</p>
          )}
        </CardContent>
      </Card>

      {/* AI Summary Button */}
      <div className="flex justify-center">
        <Button variant="outline" size="sm" onClick={() => toast.info("AI summary generation coming soon")}>
          <Brain className="h-4 w-4 mr-2" /> Generate AI Summary of Notes
        </Button>
      </div>

      {/* Submit */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate("/app/panel/dashboard")}>Save Draft</Button>
        <Button onClick={handleSubmit} disabled={!canSubmit || submitting}>
          {submitting ? "Submitting..." : "Submit Feedback"}
        </Button>
      </div>

      {/* Score Summary */}
      {allScored && (
        <Card className="shadow-card bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Score Summary</p>
            <div className="flex gap-4 flex-wrap">
              {criteria.map(c => (
                <div key={c.key} className="text-center">
                  <p className="text-lg font-bold text-foreground">{scores[c.key]}/5</p>
                  <p className="text-[10px] text-muted-foreground">{c.label}</p>
                </div>
              ))}
              <div className="text-center border-l border-border pl-4">
                <p className="text-lg font-bold text-primary">{avgScore}/5</p>
                <p className="text-[10px] text-muted-foreground">Average</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
