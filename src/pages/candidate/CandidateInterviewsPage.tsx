import { motion } from "framer-motion";
import { Video, Calendar, Clock, Users, MapPin, CheckCircle2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

const mockInterviews = [
  {
    id: "INT-R2",
    round: 2,
    type: "Video",
    title: "Technical Deep Dive",
    role: "Senior React Developer",
    scheduledStart: "2026-02-20T14:00:00+05:30",
    scheduledEnd: "2026-02-20T15:00:00+05:30",
    status: "scheduled" as const,
    instructions: "Be ready with a code editor. We'll do live coding in React + TypeScript.",
    meetingLink: "https://meet.hireops.ai/int-r2",
    panelDisplay: "2 panel members",
  },
  {
    id: "INT-R1",
    round: 1,
    type: "Video",
    title: "Technical Screening",
    role: "Senior React Developer",
    scheduledStart: "2026-02-14T10:00:00+05:30",
    scheduledEnd: "2026-02-14T11:00:00+05:30",
    status: "completed" as const,
    instructions: "",
    meetingLink: "",
    panelDisplay: "Sarah Kim",
    summary: "Strong performance in system design and React fundamentals. Demonstrated excellent problem-solving skills.",
    nextRoundPrep: "Prepare for deep-dive into state management patterns and performance optimization. Expect live coding.",
    isShareable: true,
  },
];

function canJoin(start: string): boolean {
  const startTime = new Date(start).getTime();
  const now = Date.now();
  return now >= startTime - 10 * 60 * 1000; // 10 min before
}

export default function CandidateInterviews() {
  const navigate = useNavigate();
  const upcoming = mockInterviews.filter(i => i.status === "scheduled");
  const past = mockInterviews.filter(i => i.status === "completed");

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <h1 className="text-xl font-bold text-foreground">My Interviews</h1>

      {/* Upcoming */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Upcoming</h2>
        {upcoming.length === 0 && <p className="text-sm text-muted-foreground">No upcoming interviews.</p>}
        {upcoming.map(interview => {
          const joinEnabled = canJoin(interview.scheduledStart);
          const startDate = new Date(interview.scheduledStart);
          return (
            <div key={interview.id} className="rounded-xl border border-border bg-card shadow-card p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-lg font-bold text-foreground">{interview.role}</p>
                  <p className="text-sm text-muted-foreground">Round {interview.round} · {interview.title}</p>
                </div>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">Scheduled</span>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {startDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {startDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}</span>
                <span className="flex items-center gap-1"><Video className="h-3.5 w-3.5" /> {interview.type}</span>
                <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {interview.panelDisplay}</span>
              </div>

              {interview.instructions && (
                <div className="rounded-lg bg-accent/5 border border-accent/20 p-3">
                  <p className="text-xs font-semibold text-accent mb-1">Preparation Notes</p>
                  <p className="text-xs text-muted-foreground">{interview.instructions}</p>
                </div>
              )}

              <div>
                {joinEnabled ? (
                  <button
                    onClick={() => navigate(`/candidate/interview-room/${interview.id}`)}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-teal hover:brightness-110 transition">
                    <Video className="h-4 w-4" /> Join Interview Room
                  </button>
                ) : (
                  <button disabled className="inline-flex items-center gap-2 rounded-lg bg-muted px-5 py-2.5 text-sm font-semibold text-muted-foreground cursor-not-allowed"
                    title="Join opens 10 minutes before start">
                    <Lock className="h-4 w-4" /> Join opens 10 min before start
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Past */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Past Interviews</h2>
        {past.map(interview => (
          <div key={interview.id} className="rounded-xl border border-border bg-card shadow-card p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-base font-bold text-foreground">{interview.role}</p>
                <p className="text-sm text-muted-foreground">Round {interview.round} · {interview.title}</p>
              </div>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">Completed</span>
            </div>

            {interview.isShareable && interview.summary ? (
              <div className="space-y-3">
                <div className="rounded-lg bg-accent/5 border border-accent/20 p-4">
                  <p className="text-xs font-semibold text-accent mb-2">Interview Feedback</p>
                  <p className="text-sm text-foreground">{interview.summary}</p>
                </div>
                {interview.nextRoundPrep && (
                  <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
                    <p className="text-xs font-semibold text-primary mb-2">Next Round Preparation</p>
                    <p className="text-sm text-foreground">{interview.nextRoundPrep}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg bg-muted/50 p-4 text-center">
                <p className="text-sm text-muted-foreground">Summary will be available after HR review.</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </motion.div>
  );
}
