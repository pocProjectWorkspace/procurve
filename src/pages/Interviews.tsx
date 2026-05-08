import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { recruiterInterviews, recruiterCandidates } from "@/data/recruiterMockData";
import { motion } from "framer-motion";
import { Video, Clock, Users, Sparkles, CalendarPlus, Badge as BadgeIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AIBriefDrawer from "@/components/recruiter/AIBriefDrawer";
import ScheduleInterviewModal from "@/components/recruiter/ScheduleInterviewModal";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function Interviews() {
  const navigate = useNavigate();
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefCandidate, setBriefCandidate] = useState<typeof recruiterCandidates[0] | null>(null);
  const [briefRound, setBriefRound] = useState(1);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleCandidate, setScheduleCandidate] = useState<typeof recruiterCandidates[0] | null>(null);
  const [scheduledIds, setScheduledIds] = useState<Set<string>>(new Set());

  const scheduled = recruiterInterviews.filter((i) => i.status === "scheduled");
  const completed = recruiterInterviews.filter((i) => i.status === "completed");
  const overdue = recruiterInterviews.filter((i) => i.status === "overdue");

  const findCandidate = (name: string) => recruiterCandidates.find((c) => c.name === name) || null;

  const handleAIBrief = (interview: typeof recruiterInterviews[0]) => {
    const c = findCandidate(interview.candidateName);
    if (c) {
      setBriefCandidate(c);
      setBriefRound(interview.round);
      setBriefOpen(true);
    }
  };

  const handleSchedule = (candidate: typeof recruiterCandidates[0] | null) => {
    if (!candidate) {
      // Pick first unscheduled candidate
      const unscheduled = recruiterCandidates.find(
        (c) => c.stage !== "rejected" && c.stage !== "offer" && !scheduledIds.has(c.id)
      );
      setScheduleCandidate(unscheduled || null);
    } else {
      setScheduleCandidate(candidate);
    }
    setScheduleOpen(true);
  };

  const handleScheduled = (data: any) => {
    setScheduledIds((prev) => new Set(prev).add(data.candidateId));
    toast.success("Interview scheduled");
  };

  const handleStartInterview = (interviewId: string) => {
    navigate(`/app/recruiter/interviews/${interviewId}/room`);
  };

  const statusBadge = (status: string) => {
    if (status === "scheduled") return <Badge variant="outline" className="text-accent border-accent/30 text-[10px]">Scheduled</Badge>;
    if (status === "completed") return <Badge variant="outline" className="text-muted-foreground text-[10px]">Completed</Badge>;
    return <Badge variant="destructive" className="text-[10px]">Overdue</Badge>;
  };

  const renderInterviewCard = (interview: typeof recruiterInterviews[0], i: number) => {
    const c = findCandidate(interview.candidateName);
    return (
      <motion.div
        key={interview.id}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.04 }}
        className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
              {interview.candidateName.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{interview.candidateName}</p>
              <p className="text-xs text-muted-foreground">{interview.role} · Round {interview.round}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right space-y-1">
              <p className="text-sm font-medium text-foreground flex items-center gap-1 justify-end">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                {new Date(interview.scheduledAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
              <div className="flex items-center gap-2 justify-end">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {interview.panel.join(", ") || "No panel"}
                </span>
                {statusBadge(interview.status)}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="text-xs gap-1"
                onClick={() => handleAIBrief(interview)}
              >
                <Sparkles className="h-3 w-3 text-accent" />
                AI Brief
              </Button>
              {interview.status === "scheduled" && (
                <Button
                  size="sm"
                  className="text-xs gap-1 bg-accent text-accent-foreground hover:brightness-110"
                  onClick={() => handleStartInterview(interview.id)}
                >
                  <Video className="h-3.5 w-3.5" />
                  Start Interview
                </Button>
              )}
              {interview.status === "overdue" && (
                <Button
                  size="sm"
                  className="text-xs gap-1 bg-accent text-accent-foreground hover:brightness-110"
                  onClick={() => c && handleSchedule(c)}
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Schedule
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Confirmation badges */}
        <div className="mt-2 flex gap-2">
          <Badge variant="outline" className={cn("text-[10px]", interview.confirmed ? "text-accent border-accent/20" : "text-destructive border-destructive/20")}>
            {interview.confirmed ? "✓ Confirmed" : "⏳ Pending confirmation"}
          </Badge>
          <Badge variant="outline" className={cn("text-[10px]", interview.calendarSynced ? "text-accent border-accent/20" : "text-muted-foreground")}>
            {interview.calendarSynced ? "📅 Calendar synced" : "📅 Not synced"}
          </Badge>
        </div>
      </motion.div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Interviews</h1>
          <p className="text-sm text-muted-foreground">Schedule and manage interview sessions</p>
        </div>
        <Button onClick={() => handleSchedule(null)} className="bg-accent text-accent-foreground hover:brightness-110 gap-1">
          <CalendarPlus className="h-4 w-4" />
          Schedule Interview
        </Button>
      </div>

      <Tabs defaultValue="scheduled" className="space-y-4">
        <TabsList>
          <TabsTrigger value="scheduled" className="gap-1">
            Scheduled <Badge variant="outline" className="text-[10px] ml-1">{scheduled.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="overdue" className="gap-1">
            Overdue <Badge variant="destructive" className="text-[10px] ml-1">{overdue.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="gap-1">
            Completed <Badge variant="outline" className="text-[10px] ml-1">{completed.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scheduled" className="space-y-3">
          {scheduled.map((interview, i) => renderInterviewCard(interview, i))}
        </TabsContent>
        <TabsContent value="overdue" className="space-y-3">
          {overdue.map((interview, i) => renderInterviewCard(interview, i))}
        </TabsContent>
        <TabsContent value="completed" className="space-y-3">
          {completed.map((interview, i) => renderInterviewCard(interview, i))}
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <AIBriefDrawer open={briefOpen} onOpenChange={setBriefOpen} candidate={briefCandidate} round={briefRound} />
      <ScheduleInterviewModal open={scheduleOpen} onOpenChange={setScheduleOpen} candidate={scheduleCandidate} onScheduled={handleScheduled} />
    </div>
  );
}
