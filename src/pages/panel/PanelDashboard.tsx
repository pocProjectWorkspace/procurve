import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Video, Clock, ClipboardCheck, TrendingUp, AlertTriangle,
  Play, Eye, Calendar, Users, CheckCircle2, Zap, Brain,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";

const liveInterviews = [
  { id: "live-1", candidateName: "Ahmed Al-Farsi", role: "Senior React Developer", round: "Round 1", time: "10:00 AM", mode: "Video Call", duration: "60 min", status: "live", minutesLive: 23 },
];

const todaysInterviews = [
  { id: "int-1", candidateName: "Ahmed Al-Farsi", role: "Senior React Developer", round: "Technical Round 1", time: "10:00 AM", duration: "60 min", mode: "Video Call", status: "live" },
  { id: "int-2", candidateName: "Sara Malik", role: "Product Manager", round: "Technical Round 2", time: "2:00 PM", duration: "45 min", mode: "Onsite", status: "scheduled" },
  { id: "int-3", candidateName: "John Chen", role: "DevOps Engineer", round: "Technical Round 1", time: "4:30 PM", duration: "60 min", mode: "Video Call", status: "completed" },
];

const upcomingInterviews = [
  { id: "int-4", candidate: "Fatima Noor", role: "UX Designer", round: "Round 1", date: "Tomorrow", time: "11:00 AM", panelMembers: "You + Khalid M." },
  { id: "int-5", candidate: "Raj Patel", role: "Backend Engineer", round: "Round 2", date: "Feb 21", time: "3:00 PM", panelMembers: "You + Amira H." },
  { id: "int-6", candidate: "Maria Santos", role: "Data Analyst", round: "Round 1", date: "Feb 22", time: "10:00 AM", panelMembers: "You solo" },
];

const pendingFeedback = [
  { id: "int-7", candidate: "Omar Khalil", role: "Full Stack Developer", round: "Round 1", completedAt: "Yesterday, 3:00 PM" },
  { id: "int-8", candidate: "Lina Bashar", role: "QA Engineer", round: "Round 2", completedAt: "2 days ago" },
  { id: "int-9", candidate: "Yusuf Haddad", role: "Backend Engineer", round: "Round 1", completedAt: "15 min ago" },
];

const statusBadge: Record<string, string> = {
  live: "bg-destructive/10 text-destructive border-destructive/30 animate-pulse",
  scheduled: "bg-primary/10 text-primary border-primary/30",
  completed: "bg-accent/20 text-accent border-accent/30",
};

export default function PanelDashboard() {
  const navigate = useNavigate();
  const [feedbackPopup, setFeedbackPopup] = useState<typeof pendingFeedback[0] | null>(null);

  // Pending feedback popup (simulates 15-min reminder)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (pendingFeedback.length > 0) {
        setFeedbackPopup(pendingFeedback[pendingFeedback.length - 1]);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Interview Panel Dashboard</h1>
        <p className="text-muted-foreground">Your interviews, feedback, and schedule at a glance</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Live Now", value: liveInterviews.length.toString(), icon: Zap, color: "text-destructive" },
          { label: "Today's Interviews", value: todaysInterviews.length.toString(), icon: Calendar, color: "text-primary" },
          { label: "Pending Feedback", value: pendingFeedback.length.toString(), icon: ClipboardCheck, color: "text-destructive", badge: true },
          { label: "Avg Score Given", value: "3.8/5", icon: TrendingUp, color: "text-accent" },
          { label: "Completed Today", value: todaysInterviews.filter(i => i.status === "completed").length.toString(), icon: CheckCircle2, color: "text-accent" },
        ].map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <s.icon className={`h-5 w-5 ${s.color}`} />
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                {s.badge && Number(s.value) > 0 && (
                  <Badge variant="destructive" className="text-[10px] px-1.5 py-0">!</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Feedback Alert */}
      {pendingFeedback.length > 0 && (
        <Card className="border-destructive/30 bg-destructive/5 shadow-card">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">
                {pendingFeedback.length} interview{pendingFeedback.length > 1 ? "s" : ""} awaiting your score submission
              </p>
              <p className="text-xs text-muted-foreground">{pendingFeedback.map(p => p.candidate).join(", ")}</p>
            </div>
            <Button size="sm" variant="destructive" onClick={() => navigate("/app/panel/feedback")}>Submit Now</Button>
          </CardContent>
        </Card>
      )}

      {/* Tabbed View */}
      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="live" className="text-xs">
            Live Now {liveInterviews.length > 0 && <Badge variant="destructive" className="ml-1 text-[10px] px-1 py-0">{liveInterviews.length}</Badge>}
          </TabsTrigger>
          <TabsTrigger value="today" className="text-xs">Today</TabsTrigger>
          <TabsTrigger value="upcoming" className="text-xs">Upcoming</TabsTrigger>
        </TabsList>

        {/* Live */}
        <TabsContent value="live" className="mt-4">
          {liveInterviews.length === 0 ? (
            <Card className="shadow-card"><CardContent className="p-8 text-center text-muted-foreground">No live interviews right now</CardContent></Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveInterviews.map(i => (
                <Card key={i.id} className="shadow-card border-destructive/20">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-foreground">{i.candidateName}</p>
                        <p className="text-xs text-muted-foreground">{i.role}</p>
                      </div>
                      <Badge className="bg-destructive/10 text-destructive animate-pulse text-xs">● LIVE</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <Clock className="h-3 w-3" /> {i.minutesLive}m elapsed
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 text-xs" onClick={() => navigate(`/app/panel/interview/${i.id}`)}>
                        <Play className="h-3 w-3 mr-1" /> Join
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => navigate("/app/panel/monitor")}>
                        <Eye className="h-3 w-3 mr-1" /> Monitor
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Today */}
        <TabsContent value="today" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {todaysInterviews.map(interview => (
              <Card key={interview.id} className={`shadow-card ${interview.status === "live" ? "border-destructive/20" : ""}`}>
                <CardContent className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-foreground">{interview.candidateName}</p>
                      <p className="text-xs text-muted-foreground">{interview.role}</p>
                    </div>
                    <Badge className={`text-xs ${statusBadge[interview.status]}`}>
                      {interview.status === "live" ? "● LIVE" : interview.status === "completed" ? "Completed" : "Scheduled"}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {interview.time}</div>
                    <div className="flex items-center gap-1"><Video className="h-3 w-3" /> {interview.mode}</div>
                    <div className="flex items-center gap-1"><Users className="h-3 w-3" /> {interview.round}</div>
                    <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {interview.duration}</div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => navigate(`/app/panel/candidate/${interview.id}`)}>
                      <Brain className="h-3 w-3 mr-1" /> Brief
                    </Button>
                    {interview.status === "scheduled" || interview.status === "live" ? (
                      <Button size="sm" className="flex-1 text-xs" onClick={() => navigate(`/app/panel/interview/${interview.id}`)}>
                        <Play className="h-3 w-3 mr-1" /> {interview.status === "live" ? "Join" : "Start"}
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => navigate(`/app/panel/scorecard/${interview.id}`)}>
                        <ClipboardCheck className="h-3 w-3 mr-1" /> Scorecard
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Upcoming */}
        <TabsContent value="upcoming" className="mt-4">
          <Card className="shadow-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs text-muted-foreground">
                      <th className="py-3 px-4 text-left font-medium">Candidate</th>
                      <th className="py-3 px-4 text-left font-medium">Role</th>
                      <th className="py-3 px-4 text-left font-medium">Round</th>
                      <th className="py-3 px-4 text-left font-medium">Date</th>
                      <th className="py-3 px-4 text-left font-medium">Time</th>
                      <th className="py-3 px-4 text-left font-medium">Panel</th>
                      <th className="py-3 px-4 text-left font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingInterviews.map(u => (
                      <tr key={u.id} className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">{u.candidate}</td>
                        <td className="py-3 px-4 text-muted-foreground">{u.role}</td>
                        <td className="py-3 px-4"><Badge variant="outline" className="text-xs">{u.round}</Badge></td>
                        <td className="py-3 px-4 text-muted-foreground">{u.date}</td>
                        <td className="py-3 px-4 text-muted-foreground">{u.time}</td>
                        <td className="py-3 px-4 text-xs text-muted-foreground">{u.panelMembers}</td>
                        <td className="py-3 px-4">
                          <Button size="sm" variant="ghost" className="text-xs" onClick={() => navigate(`/app/panel/candidate/${u.id}`)}>
                            <Eye className="h-3 w-3 mr-1" /> Brief
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Pending Feedback Popup */}
      <Dialog open={!!feedbackPopup} onOpenChange={() => setFeedbackPopup(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" /> Feedback Pending
            </DialogTitle>
          </DialogHeader>
          {feedbackPopup && (
            <div className="space-y-3">
              <p className="text-sm text-foreground">
                Your feedback for <span className="font-semibold">{feedbackPopup.candidate}</span> ({feedbackPopup.role} — {feedbackPopup.round}) is pending.
              </p>
              <p className="text-xs text-muted-foreground">Completed {feedbackPopup.completedAt}</p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setFeedbackPopup(null)}>Remind Me Later</Button>
            <Button onClick={() => { setFeedbackPopup(null); navigate(`/app/panel/scorecard/${feedbackPopup?.id}`); }}>
              Submit Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
