import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Target, AlertTriangle, HelpCircle, FileText, Shield, Send } from "lucide-react";
import { RecruiterCandidate } from "@/data/recruiterMockData";
import { motion } from "framer-motion";

interface AIBriefDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidate: RecruiterCandidate | null;
  round: number;
}

// Generate mock AI brief data based on candidate
function generateBrief(candidate: RecruiterCandidate, round: number) {
  const skillsMatch = [
    { name: "React / TypeScript", match: 92, mustHave: true },
    { name: "System Design", match: 78, mustHave: true },
    { name: "Node.js / Express", match: 85, mustHave: false },
    { name: "CI/CD Pipelines", match: 65, mustHave: false },
    { name: "Cloud (AWS/GCP)", match: 70, mustHave: false },
  ];

  const gaps = candidate.missingInfo
    ? [candidate.missingInfo, "Visa Status"]
    : ["Visa Status"];

  const questions = [
    { q: `What is your current notice period and earliest join date?`, why: "Critical for scheduling and timeline planning" },
    { q: "What is your current and expected salary (CTC)?", why: "Validates budget fit before advancing" },
    { q: "Do you require visa sponsorship or have valid UAE work authorization?", why: "Logistics — determines eligibility" },
    { q: "What are 3 available interview slots in the next 2 days?", why: "Scheduling coordination — speeds up process" },
    { q: `Summarize ${candidate.name}'s top 3 strengths and 2 risks vs the JD`, why: "Quick recruiter screening reference" },
    { q: "Generate a 10-minute screening call script for this candidate", why: "Helps structured phone screen" },
  ];

  const resumeHighlights = {
    projects: [
      "Led migration of monolith to microservices (12 services, 40% latency reduction)",
      "Built real-time analytics dashboard serving 50K DAU",
      "Open-source contributor to popular React state management library",
    ],
    achievements: [
      "Promoted twice in 3 years — IC to Tech Lead",
      "Reduced deployment time by 60% via CI/CD automation",
    ],
  };

  const riskFlags = candidate.riskFlag
    ? [candidate.riskFlag]
    : candidate.heatScore < 50
    ? ["Low engagement score — may not be actively looking"]
    : [];

  return { skillsMatch, gaps, questions, resumeHighlights, riskFlags };
}

export default function AIBriefDrawer({ open, onOpenChange, candidate, round }: AIBriefDrawerProps) {
  if (!candidate) return null;

  const brief = generateBrief(candidate, round);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <SheetTitle className="text-foreground">AI Brief: Candidate Snapshot</SheetTitle>
          </div>
        </SheetHeader>

        <div className="space-y-6 py-5">
          {/* 1. Candidate Overview */}
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Candidate Overview</h4>
            <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">{candidate.name}</p>
                <Badge variant="outline" className="text-xs">{candidate.stage.replace("_", " ")}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{candidate.role} · Round {round}</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-foreground font-medium">AI Score: <span className="text-accent">{candidate.aiScore}%</span></span>
                <span className="text-foreground font-medium">Must-have: <span className="text-accent">{candidate.mustHaveMatch}%</span></span>
                <span className="text-muted-foreground">Source: {candidate.source}</span>
              </div>
            </div>
          </motion.section>

          {/* 2. Top Skills Match */}
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <div className="flex items-center gap-2 mb-3">
              <Target className="h-3.5 w-3.5 text-accent" />
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Top Skills Match</h4>
            </div>
            <div className="space-y-2">
              {brief.skillsMatch.map((skill) => (
                <div key={skill.name} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-foreground">{skill.name}</span>
                    {skill.mustHave && <Badge className="text-[10px] px-1.5 py-0 bg-primary text-primary-foreground">Must-have</Badge>}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${skill.match}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground w-8 text-right">{skill.match}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 3. Gaps / Missing Info */}
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Gaps / Missing Info</h4>
            </div>
            {brief.gaps.length > 0 ? (
              <div className="space-y-2">
                {brief.gaps.map((gap) => (
                  <div key={gap} className="flex items-center justify-between rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2">
                    <span className="text-sm text-foreground">{gap}</span>
                    <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                      <Send className="h-3 w-3" />
                      Request Info
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">No missing information ✅</p>
            )}
          </motion.section>

          {/* 4. Suggested Questions */}
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="h-3.5 w-3.5 text-primary" />
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Recruiter Actions (Round {round})</h4>
            </div>
            <div className="space-y-2">
              {brief.questions.map((item, i) => (
                <div key={i} className="rounded-lg border border-border p-3">
                  <p className="text-sm font-medium text-foreground">{i + 1}. {item.q}</p>
                  <p className="text-xs text-muted-foreground mt-1 italic">Why: {item.why}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 5. Resume Highlights */}
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-3.5 w-3.5 text-accent" />
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Resume Highlights</h4>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-foreground mb-1">Key Projects</p>
                <ul className="space-y-1">
                  {brief.resumeHighlights.projects.map((p, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex gap-2">
                      <span className="text-accent mt-0.5">•</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground mb-1">Achievements</p>
                <ul className="space-y-1">
                  {brief.resumeHighlights.achievements.map((a, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex gap-2">
                      <span className="text-accent mt-0.5">•</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* 6. Risk Flags */}
          {brief.riskFlags.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-3.5 w-3.5 text-destructive" />
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk Flags</h4>
              </div>
              <div className="space-y-2">
                {brief.riskFlags.map((flag, i) => (
                  <div key={i} className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2">
                    <p className="text-sm text-destructive font-medium flex items-center gap-2">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {flag}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
