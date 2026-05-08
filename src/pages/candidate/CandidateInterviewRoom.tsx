import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Users, Clock, FileText, ArrowLeft } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const mockInterviews: Record<string, {
  id: string;
  round: number;
  title: string;
  role: string;
  scheduledStart: string;
  scheduledEnd: string;
  status: "scheduled" | "completed";
  instructions: string;
  panelMembers: { name: string; role: string }[];
}> = {
  "INT-R2": {
    id: "INT-R2",
    round: 2,
    title: "Technical Deep Dive",
    role: "Senior React Developer",
    scheduledStart: "2026-02-20T14:00:00+05:30",
    scheduledEnd: "2026-02-20T15:00:00+05:30",
    status: "scheduled",
    instructions: "Be ready with a code editor. We'll do live coding in React + TypeScript.",
    panelMembers: [
      { name: "Ravi Sharma", role: "Engineering Lead" },
      { name: "Priya Nair", role: "Senior Developer" },
    ],
  },
  "INT-R1": {
    id: "INT-R1",
    round: 1,
    title: "Technical Screening",
    role: "Senior React Developer",
    scheduledStart: "2026-02-14T10:00:00+05:30",
    scheduledEnd: "2026-02-14T11:00:00+05:30",
    status: "completed",
    instructions: "General technical discussion about your experience.",
    panelMembers: [{ name: "Sarah Kim", role: "Technical Recruiter" }],
  },
};

export default function CandidateInterviewRoom() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const interview = id ? mockInterviews[id] : null;

  const isCompleted = useMemo(() => {
    if (!interview) return false;
    return interview.status === "completed" || new Date(interview.scheduledEnd).getTime() < Date.now();
  }, [interview]);

  if (!interview) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-lg font-heading font-semibold text-foreground">Interview not found</p>
        <Button variant="outline" onClick={() => navigate("/candidate/interviews")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Interviews
        </Button>
      </motion.div>
    );
  }

  if (isCompleted) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
          <Video className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-heading font-bold text-foreground">Interview Completed</h2>
        <p className="text-sm text-muted-foreground max-w-md text-center">
          Round {interview.round} — {interview.title} has concluded. Check your Interviews page for feedback once available.
        </p>
        <Button variant="outline" onClick={() => navigate("/candidate/interviews")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Interviews
        </Button>
      </motion.div>
    );
  }

  const startDate = new Date(interview.scheduledStart);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <Button variant="ghost" size="sm" onClick={() => navigate("/candidate/interviews")} className="gap-1.5 text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Interviews
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main video area */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-video rounded-[14px] bg-sidebar border border-border overflow-hidden flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="h-20 w-20 rounded-full bg-accent/20 mx-auto flex items-center justify-center">
                <Video className="h-10 w-10 text-accent" />
              </div>
              <p className="text-sm font-medium text-sidebar-foreground">
                {camOn ? "Camera is on — waiting for others to join…" : "Camera is off"}
              </p>
              <p className="text-xs text-sidebar-foreground/60">
                {interview.role} · Round {interview.round}
              </p>
            </div>
            {/* Live indicator */}
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-background/80 backdrop-blur rounded-full px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
              <span className="text-xs font-semibold text-foreground">LIVE</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                micOn ? "bg-muted hover:bg-muted/80 text-foreground" : "bg-destructive/15 text-destructive"
              }`}
            >
              {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setCamOn(!camOn)}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                camOn ? "bg-muted hover:bg-muted/80 text-foreground" : "bg-destructive/15 text-destructive"
              }`}
            >
              {camOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
            </button>
            <button
              onClick={() => navigate("/candidate/interviews")}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
            >
              <PhoneOff className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-heading">Interview Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {startDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
              <div>
                <p className="font-medium text-foreground">{interview.title}</p>
                <p className="text-xs text-muted-foreground">Round {interview.round} · {interview.role}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-heading flex items-center gap-2">
                <Users className="h-4 w-4" /> Panel Members
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {interview.panelMembers.map((m, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {m.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {interview.instructions && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-heading flex items-center gap-2">
                  <FileText className="h-4 w-4" /> Preparation Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{interview.instructions}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </motion.div>
  );
}
