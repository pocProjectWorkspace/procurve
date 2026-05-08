import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Video, Clock, User, Target, FileText, Sparkles, CheckCircle2, Save, ExternalLink } from "lucide-react";
import { recruiterInterviews, recruiterCandidates } from "@/data/recruiterMockData";
import { motion } from "framer-motion";
import { toast } from "sonner";

const scorecardCriteria = [
  { key: "technical", label: "Technical Skills", weight: 30 },
  { key: "problem_solving", label: "Problem Solving", weight: 25 },
  { key: "communication", label: "Communication", weight: 15 },
  { key: "culture_fit", label: "Culture Fit", weight: 15 },
  { key: "leadership", label: "Leadership Potential", weight: 15 },
];

const aiSuggestions = [
  "Ask about experience with distributed systems — resume mentions microservices but limited detail.",
  "Probe deeper on team management: candidate claims 5 direct reports but short tenure at last role.",
  "Notice period is 30 days — confirm availability aligns with project kickoff.",
  "Strong match on React/TS but no mention of testing frameworks — clarify TDD experience.",
];

export default function InterviewRoom() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const interview = recruiterInterviews.find((i) => i.id === id);
  const candidate = recruiterCandidates.find((c) => c.name === interview?.candidateName);

  const [notes, setNotes] = useState("");
  const [recommendation, setRecommendation] = useState("hold");
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(scorecardCriteria.map((c) => [c.key, 0]))
  );
  const [isLive, setIsLive] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  if (!interview) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Interview not found.</p>
        <Button variant="outline" onClick={() => navigate(-1)} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-1" /> Go Back
        </Button>
      </div>
    );
  }

  const meetingLink = "https://meet.google.com/abc-defg-hij";

  const handleStartCall = () => {
    setIsLive(true);
    window.open(meetingLink, "_blank");
  };

  const totalScore = scorecardCriteria.reduce((sum, c) => {
    return sum + (scores[c.key] || 0) * (c.weight / 100);
  }, 0);

  const handleSave = () => {
    setIsSaved(true);
    toast.success("Interview feedback saved successfully", {
      description: `${interview.candidateName} — Round ${interview.round} · Recommendation: ${recommendation}`,
    });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
              Interview Room
              {isLive && <Badge className="bg-destructive text-destructive-foreground text-[10px] animate-pulse">● LIVE</Badge>}
            </h1>
            <p className="text-xs text-muted-foreground">{interview.candidateName} · {interview.role} · Round {interview.round}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {!isLive ? (
            <Button onClick={handleStartCall} className="bg-accent text-accent-foreground hover:brightness-110 gap-1">
              <Video className="h-4 w-4" /> Start Call
              <ExternalLink className="h-3 w-3" />
            </Button>
          ) : (
            <Button variant="destructive" onClick={() => setIsLive(false)} className="gap-1">
              <Video className="h-4 w-4" /> End Call
            </Button>
          )}
        </div>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Candidate Info */}
        <div className="space-y-4">
          <Card className="p-4 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <User className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Candidate Card</h3>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                {interview.candidateName.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{interview.candidateName}</p>
                <p className="text-xs text-muted-foreground">{interview.role}</p>
              </div>
            </div>
            {candidate && (
              <div className="space-y-2 pt-2 border-t border-border">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">AI Score</span>
                  <span className="font-semibold text-accent">{candidate.aiScore}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Must-have Match</span>
                  <span className="font-semibold text-foreground">{candidate.mustHaveMatch}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Experience</span>
                  <span className="text-foreground">{candidate.experience}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Notice</span>
                  <span className="text-foreground">{candidate.noticePeriod}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Source</span>
                  <span className="text-foreground">{candidate.source}</span>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Round Info</h3>
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>Round {interview.round} · {interview.status}</p>
              <p>Panel: {interview.panel.join(", ") || "Not assigned"}</p>
              <p>Scheduled: {new Date(interview.scheduledAt).toLocaleString()}</p>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Resume Highlights</h3>
            </div>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li className="flex gap-1"><span className="text-accent">•</span> Led migration to microservices architecture</li>
              <li className="flex gap-1"><span className="text-accent">•</span> Built real-time analytics dashboard (50K DAU)</li>
              <li className="flex gap-1"><span className="text-accent">•</span> Promoted IC → Tech Lead in 3 years</li>
            </ul>
          </Card>
        </div>

        {/* Center: Scorecard & Notes */}
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Target className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Scorecard</h3>
              <Badge variant="outline" className="ml-auto text-xs">
                Weighted: {totalScore.toFixed(1)}/10
              </Badge>
            </div>
            <div className="space-y-3">
              {scorecardCriteria.map((criteria) => (
                <div key={criteria.key}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-foreground">{criteria.label}</span>
                    <span className="text-[10px] text-muted-foreground">{criteria.weight}% weight</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
                      <button
                        key={v}
                        onClick={() => setScores((prev) => ({ ...prev, [criteria.key]: v }))}
                        className={`w-full h-6 rounded text-[10px] font-medium transition-colors ${
                          scores[criteria.key] >= v
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-semibold text-foreground mb-2">Interview Notes</h3>
            <Textarea
              placeholder="Type your notes here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={8}
              className="text-sm"
            />
          </Card>

          <Card className="p-4 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Recommendation</h3>
            <Select value={recommendation} onValueChange={setRecommendation}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="select">✅ Select — Move Forward</SelectItem>
                <SelectItem value="hold">⏸ Hold — Need More Info</SelectItem>
                <SelectItem value="reject">❌ Reject — Not a Fit</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleSave} disabled={isSaved} className="w-full bg-accent text-accent-foreground hover:brightness-110 gap-1">
              {isSaved ? <><CheckCircle2 className="h-4 w-4" /> Saved</> : <><Save className="h-4 w-4" /> Save Feedback</>}
            </Button>
          </Card>
        </div>

        {/* Right: AI Panel */}
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">AI Suggestions</h3>
            </div>
            <div className="space-y-2">
              {aiSuggestions.map((suggestion, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-lg border border-accent/20 bg-accent/5 p-3"
                >
                  <p className="text-xs text-foreground">{suggestion}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-sm font-semibold text-foreground mb-2">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start text-xs gap-2">
                <FileText className="h-3 w-3" /> Generate Transcript
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-xs gap-2">
                <Sparkles className="h-3 w-3" /> Generate Summary
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-xs gap-2">
                <Target className="h-3 w-3" /> Compare with JD
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
