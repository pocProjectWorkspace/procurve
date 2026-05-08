import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Video, Clock, Wifi, WifiOff, Users, Play, Brain, Lightbulb, MessageSquare,
  ArrowLeft, Search, Bookmark, AlertTriangle, Shield, Mic, MicOff, Camera,
  CameraOff, Monitor, Phone, Captions, CircleDot, Eye, ChevronRight,
  Activity, TrendingUp, Smile, Meh, Frown, CheckCircle2, XCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

// ── Mock Data ──────────────────────────────────────────────────

interface PanelMember { name: string; role: string; presence: "in_call" | "waiting" | "dropped"; }
interface TranscriptLine { timestamp: string; speaker: string; text: string; bookmarked?: boolean; }
interface AIFlag { type: string; severity: "green" | "yellow" | "red"; label: string; }
interface LiveSession {
  id: string; candidate: string; role: string; round: string;
  status: "Live" | "Starting" | "Connection Issue" | "Recording Off" | "Ending Soon";
  startedAt: string; durationLive: number; connectionQuality: "Good" | "Fair" | "Poor";
  packetLoss: number; recordingEnabled: boolean; panelCount: number; leadInterviewer: string;
  panelMembers: PanelMember[]; transcript: TranscriptLine[];
  aiQuestions: string[]; aiFlags: AIFlag[];
  sentiment: "calm" | "neutral" | "stressed"; confidence: number;
  objective: string; notes: string;
  scorecard: { communication: number; problemSolving: number; depth: number; cultureFit: number; };
  decision: string;
}

const names = ["Ahmed Al-Farsi","Sara Malik","Fatima Noor","Raj Patel","Omar Hassan","Priya Sharma","Yusuf Khan","Layla Ahmed","Chen Wei","Maria Santos","David Kim","Nadia Begum","Tariq Mahmood","Hana Ito","James Wilson","Reem Al-Rashid","Vikram Singh","Aisha Osman","Lucas Ferreira","Zainab Ali"];
const roles = ["Senior React Developer","Product Manager","UX Designer","Backend Engineer","DevOps Engineer","Data Analyst","QA Lead","Mobile Developer","ML Engineer","Full Stack Developer"];
const rounds = ["Round 1","Round 2","Round 3","Final Round"];
const statuses: LiveSession["status"][] = ["Live","Live","Live","Live","Live","Starting","Starting","Connection Issue","Recording Off","Ending Soon","Live","Live","Live","Live","Live","Starting","Live","Ending Soon","Live","Connection Issue"];
const qualities: LiveSession["connectionQuality"][] = ["Good","Good","Good","Fair","Poor","Good","Good","Fair","Good","Good"];
const panelNames = ["Dr. Khalid","Eng. Fatima","Mr. Ravi","Ms. Sarah","Dr. Chen","Eng. Omar","Ms. Priya","Mr. James","Dr. Layla","Eng. David"];
const sentiments: LiveSession["sentiment"][] = ["calm","neutral","stressed","calm","neutral"];
const objectives = [
  "Assess deep technical skills in React, TypeScript, and system design. Evaluate problem-solving approach and communication clarity.",
  "Evaluate product thinking, stakeholder management, and strategic vision. Assess prioritization frameworks and data-driven decision making.",
  "Gauge design process, user empathy, and visual craft. Evaluate portfolio depth and cross-functional collaboration skills.",
  "Test backend architecture knowledge, database design, and API best practices. Evaluate scalability thinking.",
  "Evaluate cloud infrastructure knowledge, CI/CD pipeline design, and incident management approach.",
];

function generateTranscript(): TranscriptLine[] {
  const lines: TranscriptLine[] = [
    { timestamp: "00:01", speaker: "System", text: "Interview session started. Recording enabled." },
    { timestamp: "00:02", speaker: "Panel", text: "Good morning! Thank you for joining. Let me start with a brief introduction." },
    { timestamp: "00:04", speaker: "Candidate", text: "Thank you for having me. I'm excited about this opportunity." },
    { timestamp: "00:06", speaker: "Panel", text: "Can you walk me through your most recent project and your role in it?" },
    { timestamp: "00:08", speaker: "Candidate", text: "Sure, I led the frontend migration of our e-commerce platform from a legacy jQuery codebase to React with TypeScript." },
    { timestamp: "00:10", speaker: "Candidate", text: "We used a micro-frontend architecture to allow parallel team development and reduced bundle size by 40%." },
    { timestamp: "00:12", speaker: "Panel", text: "Interesting. How did you handle state management across micro-frontends?" },
    { timestamp: "00:14", speaker: "Candidate", text: "We used a shared event bus for cross-app communication and Redux Toolkit within each micro-frontend for local state." },
    { timestamp: "00:16", speaker: "Panel", text: "What were the biggest challenges you faced during the migration?" },
    { timestamp: "00:18", speaker: "Candidate", text: "Testing was the biggest challenge. We had to build a custom integration test framework to validate cross-app interactions." },
  ];
  return lines;
}

function generateSessions(): LiveSession[] {
  return Array.from({ length: 20 }, (_, i) => ({
    id: `session-${i + 1}`,
    candidate: names[i % names.length],
    role: roles[i % roles.length],
    round: rounds[i % rounds.length],
    status: statuses[i % statuses.length],
    startedAt: `${9 + Math.floor(i / 4)}:${String((i * 7) % 60).padStart(2, "0")} AM`,
    durationLive: Math.floor(Math.random() * 55) + 2,
    connectionQuality: qualities[i % qualities.length],
    packetLoss: i % 5 === 4 ? 12 : i % 3 === 2 ? 5 : 1,
    recordingEnabled: statuses[i % statuses.length] !== "Recording Off",
    panelCount: 2 + (i % 2),
    leadInterviewer: panelNames[i % panelNames.length],
    panelMembers: [
      { name: panelNames[i % panelNames.length], role: "Lead", presence: "in_call" },
      { name: panelNames[(i + 3) % panelNames.length], role: "Technical", presence: i % 7 === 0 ? "dropped" : "in_call" },
      ...(i % 2 === 0 ? [{ name: panelNames[(i + 5) % panelNames.length], role: "HR Observer", presence: "waiting" as const }] : []),
    ],
    transcript: generateTranscript(),
    aiQuestions: [
      "How do you handle ambiguity in requirements?",
      "Describe a system you designed from scratch.",
      "Walk me through your debugging process for production issues.",
      "How do you prioritize technical debt vs features?",
      "Tell me about a time you disagreed with a design decision.",
      "What's your approach to code reviews?",
      "How do you stay updated with industry trends?",
      "Describe your ideal team collaboration setup.",
    ],
    aiFlags: [
      ...(i % 4 === 0 ? [{ type: "risk", severity: "red" as const, label: "Comp mismatch detected" }] : []),
      ...(i % 3 === 0 ? [{ type: "warning", severity: "yellow" as const, label: "Experience gap in system design" }] : []),
      ...(i % 5 === 0 ? [{ type: "info", severity: "green" as const, label: "Strong communication skills" }] : []),
      { type: "info", severity: "green" as const, label: "Consistency check passed" },
    ],
    sentiment: sentiments[i % sentiments.length],
    confidence: 50 + Math.floor(Math.random() * 45),
    objective: objectives[i % objectives.length],
    notes: "",
    scorecard: { communication: 0, problemSolving: 0, depth: 0, cultureFit: 0 },
    decision: "",
  }));
}

// ── Component ──────────────────────────────────────────────────

const statusStyles: Record<string, string> = {
  Live: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Starting: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  "Connection Issue": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "Recording Off": "bg-destructive/15 text-destructive border-destructive/30",
  "Ending Soon": "bg-purple-500/15 text-purple-400 border-purple-500/30",
};

const connIcon = (q: string) => {
  if (q === "Good") return <Wifi className="h-3 w-3 text-emerald-400" />;
  if (q === "Fair") return <Wifi className="h-3 w-3 text-amber-400" />;
  return <WifiOff className="h-3 w-3 text-destructive" />;
};

const sentimentIcon = (s: string) => {
  if (s === "calm") return <Smile className="h-4 w-4 text-emerald-400" />;
  if (s === "neutral") return <Meh className="h-4 w-4 text-amber-400" />;
  return <Frown className="h-4 w-4 text-destructive" />;
};

export default function PanelMonitor() {
  const navigate = useNavigate();
  const [sessions] = useState<LiveSession[]>(generateSessions);
  const [selectedId, setSelectedId] = useState(sessions[0].id);
  const [sessionData, setSessionData] = useState<Record<string, { notes: string; scorecard: LiveSession["scorecard"]; decision: string }>>({});
  const [searchFilter, setSearchFilter] = useState("");
  const [transcriptSearch, setTranscriptSearch] = useState("");
  const [showBrief, setShowBrief] = useState(false);
  const [showJoinRoom, setShowJoinRoom] = useState(false);
  const [liveTimers, setLiveTimers] = useState<Record<string, number>>(() => {
    const m: Record<string, number> = {};
    sessions.forEach(s => { m[s.id] = s.durationLive; });
    return m;
  });

  const selected = sessions.find(s => s.id === selectedId)!;
  const sd = sessionData[selectedId] || { notes: "", scorecard: { communication: 0, problemSolving: 0, depth: 0, cultureFit: 0 }, decision: "" };

  // Simulate live timer increments
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveTimers(prev => {
        const next = { ...prev };
        sessions.forEach(s => {
          if (s.status === "Live") next[s.id] = (next[s.id] || s.durationLive) + 1;
        });
        return next;
      });
    }, 12000);
    return () => clearInterval(interval);
  }, [sessions]);

  const updateSD = useCallback((updates: Partial<typeof sd>) => {
    setSessionData(prev => ({ ...prev, [selectedId]: { ...sd, ...updates } }));
  }, [selectedId, sd]);

  const filteredSessions = searchFilter
    ? sessions.filter(s => s.candidate.toLowerCase().includes(searchFilter.toLowerCase()) || s.role.toLowerCase().includes(searchFilter.toLowerCase()))
    : sessions;

  const liveCount = sessions.filter(s => s.status === "Live").length;

  const saveFeedback = () => {
    if (!sd.decision) { toast.error("Please select a decision"); return; }
    toast.success("Feedback saved for " + selected.candidate);
  };

  return (
    <div className="space-y-4 animate-in">
      {/* Header */}
      <div className="flex items-center gap-4 flex-wrap">
        <Button variant="ghost" size="sm" onClick={() => navigate("/app/panel/dashboard")}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            Live Interview Monitor
            <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" /></span>
          </h1>
          <p className="text-muted-foreground text-sm">{liveCount} live · {sessions.length} total sessions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT: Session List */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input value={searchFilter} onChange={e => setSearchFilter(e.target.value)} placeholder="Search sessions…" className="pl-9 h-8 text-sm" />
          </div>
          <ScrollArea className="h-[calc(100vh-220px)]">
            <div className="space-y-2 pr-2">
              {filteredSessions.map(s => (
                <Card
                  key={s.id}
                  className={`cursor-pointer transition-all ${selectedId === s.id ? "ring-2 ring-primary shadow-lg" : "hover:shadow-md"}`}
                  onClick={() => setSelectedId(s.id)}
                >
                  <CardContent className="p-3 space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground text-sm truncate">{s.candidate}</p>
                        <p className="text-xs text-muted-foreground truncate">{s.role} · {s.round}</p>
                      </div>
                      <Badge className={`text-[10px] shrink-0 ${statusStyles[s.status]}`}>
                        {s.status === "Live" && <span className="mr-1 relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" /></span>}
                        {s.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {liveTimers[s.id] ?? s.durationLive}m</span>
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {s.panelCount}</span>
                      <span className="flex items-center gap-1">{connIcon(s.connectionQuality)} {s.connectionQuality}</span>
                      {!s.recordingEnabled && <span className="text-destructive flex items-center gap-0.5"><CircleDot className="h-3 w-3" /> REC OFF</span>}
                    </div>
                    <div className="flex gap-1.5">
                      <Button size="sm" className="flex-1 text-xs h-7" onClick={e => { e.stopPropagation(); setSelectedId(s.id); setShowJoinRoom(true); }}>
                        <Play className="h-3 w-3 mr-1" /> Join
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7" onClick={e => { e.stopPropagation(); setSelectedId(s.id); setShowBrief(true); }}>
                        <Eye className="h-3 w-3 mr-1" /> Brief
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* RIGHT: Detail Panel */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {/* Header card */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <h2 className="text-lg font-bold text-foreground">{selected.candidate}</h2>
                  <p className="text-sm text-muted-foreground">{selected.role} · {selected.round} · Led by {selected.leadInterviewer}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={statusStyles[selected.status]}>{selected.status}</Badge>
                  <Badge variant="outline" className="text-xs gap-1">{connIcon(selected.connectionQuality)} {selected.connectionQuality} · {selected.packetLoss}% loss</Badge>
                  <Badge variant="outline" className={`text-xs gap-1 ${selected.recordingEnabled ? "text-emerald-400" : "text-destructive"}`}>
                    <CircleDot className="h-3 w-3" /> {selected.recordingEnabled ? "REC ON" : "REC OFF"}
                  </Badge>
                  <Badge variant="outline" className="text-xs"><Clock className="h-3 w-3 mr-1" /> {liveTimers[selected.id] ?? selected.durationLive}m live</Badge>
                </div>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                <Button size="sm" onClick={() => setShowJoinRoom(true)}><Play className="h-3 w-3 mr-1" /> Join Interview Room</Button>
                <Button size="sm" variant="outline" onClick={() => navigate(`/app/panel/scorecard/${selected.id}`)}>Open Scorecard</Button>
                <Button size="sm" variant="outline" onClick={() => toast.info("Escalation sent to HR Head")}>
                  <AlertTriangle className="h-3 w-3 mr-1" /> Escalate
                </Button>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="overview" className="space-y-3">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="transcript">Transcript</TabsTrigger>
              <TabsTrigger value="ai-signals">AI Signals</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
            </TabsList>

            {/* OVERVIEW */}
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Objective */}
                <Card className="shadow-card">
                  <CardHeader className="pb-2"><CardTitle className="text-sm">Round Objective</CardTitle></CardHeader>
                  <CardContent><p className="text-xs text-muted-foreground">{selected.objective}</p></CardContent>
                </Card>
                {/* Panel members */}
                <Card className="shadow-card">
                  <CardHeader className="pb-2"><CardTitle className="text-sm">Panel Members</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {selected.panelMembers.map((pm, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${pm.presence === "in_call" ? "bg-emerald-500" : pm.presence === "waiting" ? "bg-amber-500" : "bg-destructive"}`} />
                          <span className="text-foreground">{pm.name}</span>
                          <span className="text-xs text-muted-foreground">({pm.role})</span>
                        </div>
                        <Badge variant="outline" className="text-[10px]">{pm.presence.replace("_", " ")}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
              {/* AI Questions */}
              <Card className="shadow-card border-accent/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-accent" /> AI Suggested Probing Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selected.aiQuestions.map((q, i) => (
                    <div key={i} className="p-2 rounded border border-border/50 text-xs text-foreground hover:bg-muted/50 cursor-pointer transition-colors flex items-center justify-between gap-2"
                      onClick={() => { navigator.clipboard.writeText(q); toast.success("Copied"); }}>
                      <span>{q}</span>
                      <CheckCircle2 className="h-3 w-3 text-muted-foreground shrink-0" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* TRANSCRIPT */}
            <TabsContent value="transcript" className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input value={transcriptSearch} onChange={e => setTranscriptSearch(e.target.value)} placeholder="Search transcript…" className="pl-9 h-8 text-sm" />
                </div>
              </div>
              <Card className="shadow-card">
                <CardContent className="p-0">
                  <ScrollArea className="h-[400px]">
                    <div className="divide-y divide-border/30">
                      {selected.transcript
                        .filter(l => !transcriptSearch || l.text.toLowerCase().includes(transcriptSearch.toLowerCase()))
                        .map((line, i) => (
                        <div key={i} className="flex gap-3 p-3 hover:bg-muted/30 transition-colors group">
                          <span className="text-[10px] text-muted-foreground w-10 shrink-0 pt-0.5">{line.timestamp}</span>
                          <div className="flex-1">
                            <span className={`text-xs font-medium ${line.speaker === "Candidate" ? "text-accent" : line.speaker === "Panel" ? "text-primary" : "text-muted-foreground"}`}>{line.speaker}</span>
                            <p className="text-sm text-foreground mt-0.5">{line.text}</p>
                          </div>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => toast.success("Moment bookmarked at " + line.timestamp)}>
                            <Bookmark className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            {/* AI SIGNALS */}
            <TabsContent value="ai-signals" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Card className="shadow-card">
                  <CardContent className="p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Sentiment</p>
                    <div className="flex items-center justify-center gap-1">
                      {sentimentIcon(selected.sentiment)}
                      <span className="text-sm font-medium text-foreground capitalize">{selected.sentiment}</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-card">
                  <CardContent className="p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                    <p className="text-lg font-bold text-foreground">{selected.confidence}%</p>
                  </CardContent>
                </Card>
                <Card className="shadow-card">
                  <CardContent className="p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Consistency</p>
                    <div className="flex items-center justify-center gap-1">
                      <div className={`h-2.5 w-2.5 rounded-full ${selected.confidence > 60 ? "bg-emerald-500" : "bg-amber-500"}`} />
                      <span className="text-sm font-medium text-foreground">{selected.confidence > 60 ? "Aligned" : "Gaps"}</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-card">
                  <CardContent className="p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Risk Flags</p>
                    <p className="text-lg font-bold text-foreground">{selected.aiFlags.filter(f => f.severity === "red").length}</p>
                  </CardContent>
                </Card>
              </div>
              <Card className="shadow-card">
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Shield className="h-4 w-4" /> AI Flags & Alerts</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {selected.aiFlags.map((flag, i) => (
                    <div key={i} className={`flex items-center gap-2 p-2 rounded text-xs ${flag.severity === "red" ? "bg-destructive/10 text-destructive" : flag.severity === "yellow" ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"}`}>
                      {flag.severity === "red" ? <XCircle className="h-3.5 w-3.5" /> : flag.severity === "yellow" ? <AlertTriangle className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                      {flag.label}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* FEEDBACK */}
            <TabsContent value="feedback" className="space-y-4">
              <Card className="shadow-card">
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><MessageSquare className="h-4 w-4 text-primary" /> Quick Notes & Scorecard</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <Textarea value={sd.notes} onChange={e => updateSD({ notes: e.target.value })} placeholder="Observation notes…" className="min-h-[100px] resize-y" />
                  <div className="grid grid-cols-2 gap-4">
                    {(["communication", "problemSolving", "depth", "cultureFit"] as const).map(key => (
                      <div key={key} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                          <span className="text-xs font-medium text-foreground">{sd.scorecard[key]}/5</span>
                        </div>
                        <Slider value={[sd.scorecard[key]]} min={0} max={5} step={1}
                          onValueChange={([v]) => updateSD({ scorecard: { ...sd.scorecard, [key]: v } })} />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs text-muted-foreground">Decision</span>
                    <Select value={sd.decision} onValueChange={v => updateSD({ decision: v })}>
                      <SelectTrigger className="h-9"><SelectValue placeholder="Select decision…" /></SelectTrigger>
                      <SelectContent>
                        {["Strong Hire","Hire","Lean Hire","No Hire","Strong No Hire"].map(d => (
                          <SelectItem key={d} value={d}>{d}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={saveFeedback} className="w-full">Save Feedback</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* AI Brief Drawer */}
      <Sheet open={showBrief} onOpenChange={setShowBrief}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader><SheetTitle className="flex items-center gap-2"><Brain className="h-4 w-4 text-accent" /> AI Brief — {selected.candidate}</SheetTitle></SheetHeader>
          <div className="space-y-4 mt-4">
            <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
              <p className="text-xs font-medium text-foreground mb-1">Top Strengths</p>
              <ul className="text-xs text-muted-foreground list-disc ml-4 space-y-1">
                <li>Strong frontend architecture experience</li>
                <li>Clear communication style</li>
                <li>Proven leadership in migration projects</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/20">
              <p className="text-xs font-medium text-foreground mb-1">Concerns</p>
              <ul className="text-xs text-muted-foreground list-disc ml-4 space-y-1">
                <li>Limited backend/system design depth</li>
                <li>Notice period not confirmed</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs font-medium text-foreground mb-1">JD Match Score</p>
              <p className="text-2xl font-bold text-accent">78%</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs font-medium text-foreground mb-1">Missing Info</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {["Notice Period","Salary Expectation","Visa Status"].map(i => (
                  <Badge key={i} variant="outline" className="text-[10px] text-amber-400 border-amber-500/30">{i}</Badge>
                ))}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs font-medium text-foreground mb-1">Previous Rounds</p>
              <p className="text-xs text-muted-foreground">R1: Technical — Score 4.2/5, Recommended: Hire</p>
            </div>
            <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
              <p className="text-xs font-medium text-foreground mb-1">Focus Areas for This Round</p>
              <ul className="text-xs text-muted-foreground list-disc ml-4 space-y-1">
                <li>Deep-dive into system design approach</li>
                <li>Evaluate scalability thinking</li>
                <li>Probe leadership & conflict resolution</li>
              </ul>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Join Interview Room Dialog */}
      <Dialog open={showJoinRoom} onOpenChange={setShowJoinRoom}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
          <div className="bg-card">
            {/* Video area */}
            <div className="bg-muted/80 aspect-video relative flex items-center justify-center">
              <div className="text-center space-y-3">
                <Video className="h-16 w-16 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">Interview Room — {selected.candidate}</p>
                <p className="text-xs text-muted-foreground">{selected.role} · {selected.round}</p>
                <Badge className={statusStyles[selected.status]}>{selected.status}</Badge>
              </div>
              {/* Panel tiles */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                {selected.panelMembers.filter(p => p.presence === "in_call").map((p, i) => (
                  <div key={i} className="w-24 h-16 bg-muted rounded border border-border flex items-center justify-center">
                    <span className="text-[10px] text-muted-foreground">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Controls */}
            <div className="flex items-center justify-center gap-3 p-3 border-t border-border">
              <Button variant="outline" size="sm"><Mic className="h-4 w-4" /></Button>
              <Button variant="outline" size="sm"><Camera className="h-4 w-4" /></Button>
              <Button variant="outline" size="sm"><Monitor className="h-4 w-4" /></Button>
              <Button variant="outline" size="sm"><CircleDot className="h-4 w-4" /></Button>
              <Button variant="outline" size="sm"><Captions className="h-4 w-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => { setShowJoinRoom(false); toast.info("Left interview room"); }}>
                <Phone className="h-4 w-4 mr-1" /> Leave
              </Button>
            </div>
            {/* Sidebar tabs inside room */}
            <div className="border-t border-border">
              <Tabs defaultValue="sidekick" className="p-3">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="sidekick">AI Sidekick</TabsTrigger>
                  <TabsTrigger value="live-transcript">Transcript</TabsTrigger>
                  <TabsTrigger value="room-scorecard">Scorecard</TabsTrigger>
                </TabsList>
                <TabsContent value="sidekick" className="mt-2 space-y-2 max-h-48 overflow-y-auto">
                  {selected.aiQuestions.slice(0, 5).map((q, i) => (
                    <div key={i} className="p-2 rounded border border-border/50 text-xs text-foreground hover:bg-muted/50 cursor-pointer" onClick={() => toast.success("Question copied")}>
                      {q}
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="live-transcript" className="mt-2 max-h-48 overflow-y-auto space-y-1">
                  {selected.transcript.slice(-5).map((l, i) => (
                    <div key={i} className="text-xs"><span className="text-muted-foreground">{l.timestamp}</span> <span className="font-medium">{l.speaker}:</span> {l.text}</div>
                  ))}
                </TabsContent>
                <TabsContent value="room-scorecard" className="mt-2 space-y-2">
                  <p className="text-xs text-muted-foreground">Rate and submit from the Feedback tab in the main panel.</p>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
