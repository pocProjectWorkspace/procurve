import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Video, VideoOff, Mic, MicOff, Clock, ArrowLeft, CheckCircle2, XCircle,
  Lightbulb, User, Play, Pause, RotateCcw, MessageSquare, Brain, ClipboardCheck,
  Star, Phone, ExternalLink, Camera, Settings,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const suggestedQuestions = [
  "Walk me through how you'd design a real-time notification system at scale.",
  "Describe a situation where you had to refactor a large codebase. What was your approach?",
  "How do you handle state management in a complex React application?",
  "Tell me about a time you disagreed with a technical decision. How did you handle it?",
  "How would you set up a CI/CD pipeline for a microservices architecture?",
  "Explain your approach to testing — unit, integration, and e2e.",
  "How do you handle performance bottlenecks in production?",
  "What's your experience with observability and monitoring?",
];

const mockMeetingLink = "https://meet.google.com/abc-defg-hij";

export default function PanelInterviewRoom() {
  const navigate = useNavigate();
  const { interviewId } = useParams();
  const [phase, setPhase] = useState<"prejoin" | "incall">("prejoin");
  const [notes, setNotes] = useState("");
  const [timerSeconds, setTimerSeconds] = useState(3600);
  const [timerRunning, setTimerRunning] = useState(false);
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [cameraPermission, setCameraPermission] = useState<"granted" | "denied" | "pending">("pending");
  const [micPermission, setMicPermission] = useState<"granted" | "denied" | "pending">("pending");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Request camera/mic permissions
  useEffect(() => {
    async function requestPermissions() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCameraPermission("granted");
        setMicPermission("granted");
      } catch {
        setCameraPermission("denied");
        setMicPermission("denied");
      }
    }
    requestPermissions();
    return () => { streamRef.current?.getTracks().forEach(t => t.stop()); };
  }, []);

  // Timer
  useEffect(() => {
    if (timerRunning && timerSeconds > 0) {
      intervalRef.current = setInterval(() => setTimerSeconds(p => p - 1), 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [timerRunning, timerSeconds]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleJoin = () => {
    setPhase("incall");
    setTimerRunning(true);
    window.open(mockMeetingLink, "_blank");
    toast.success("Interview started — meeting link opened");
  };

  const handleMarkComplete = () => {
    setTimerRunning(false);
    toast.success("Interview marked as completed");
    navigate(`/app/panel/scorecard/${interviewId}`);
  };

  const permissionIcon = (status: string) => {
    if (status === "granted") return <CheckCircle2 className="h-4 w-4 text-accent" />;
    if (status === "denied") return <XCircle className="h-4 w-4 text-destructive" />;
    return <Clock className="h-4 w-4 text-muted-foreground animate-spin" />;
  };

  // PRE-JOIN SCREEN
  if (phase === "prejoin") {
    return (
      <div className="space-y-6 animate-in max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate("/app/panel/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          <div>
            <h1 className="text-xl font-bold text-foreground">Join Interview</h1>
            <p className="text-muted-foreground text-sm">Ahmed Al-Farsi · Senior React Developer · Technical Round 1</p>
          </div>
        </div>

        {/* Camera Preview */}
        <Card className="shadow-card">
          <CardContent className="p-0">
            <div className="aspect-video bg-card rounded-lg overflow-hidden relative">
              {cameraPermission === "granted" ? (
                <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover scale-x-[-1]" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <div className="text-center space-y-2">
                    <Camera className="h-12 w-12 text-muted-foreground/40 mx-auto" />
                    <p className="text-sm text-muted-foreground">Camera access required</p>
                  </div>
                </div>
              )}
              {/* Camera/Mic controls overlay */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                <Button
                  size="icon"
                  variant={cameraOn ? "secondary" : "destructive"}
                  className="rounded-full h-12 w-12"
                  onClick={() => {
                    setCameraOn(!cameraOn);
                    streamRef.current?.getVideoTracks().forEach(t => t.enabled = !cameraOn);
                  }}
                >
                  {cameraOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                </Button>
                <Button
                  size="icon"
                  variant={micOn ? "secondary" : "destructive"}
                  className="rounded-full h-12 w-12"
                  onClick={() => {
                    setMicOn(!micOn);
                    streamRef.current?.getAudioTracks().forEach(t => t.enabled = !micOn);
                  }}
                >
                  {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Permission Status */}
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                {permissionIcon(cameraPermission)}
                <div>
                  <p className="text-sm font-medium text-foreground">Camera</p>
                  <p className="text-xs text-muted-foreground capitalize">{cameraPermission}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                {permissionIcon(micPermission)}
                <div>
                  <p className="text-sm font-medium text-foreground">Microphone</p>
                  <p className="text-xs text-muted-foreground capitalize">{micPermission}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Join Button */}
        <div className="flex gap-3 justify-center">
          <Button size="lg" onClick={handleJoin} className="px-8">
            <Play className="h-5 w-5 mr-2" /> Join Interview
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.open(mockMeetingLink, "_blank")}>
            <ExternalLink className="h-5 w-5 mr-2" /> Open Meeting Link
          </Button>
        </div>
      </div>
    );
  }

  // IN-CALL SCREEN
  return (
    <div className="space-y-4 animate-in">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate("/app/panel/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Exit
          </Button>
          <div>
            <h1 className="text-lg font-bold text-foreground">Ahmed Al-Farsi · Technical Round 1</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Timer */}
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${timerSeconds < 300 ? "border-destructive/50 bg-destructive/5" : "border-border bg-muted/50"}`}>
            <Clock className={`h-4 w-4 ${timerSeconds < 300 ? "text-destructive" : "text-muted-foreground"}`} />
            <span className={`text-lg font-mono font-bold ${timerSeconds < 300 ? "text-destructive" : "text-foreground"}`}>
              {formatTime(timerSeconds)}
            </span>
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setTimerRunning(!timerRunning)}>
              {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </Button>
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => { setTimerSeconds(3600); setTimerRunning(false); }}>
              <RotateCcw className="h-3 w-3" />
            </Button>
          </div>
          {/* Call controls */}
          <div className="flex gap-2">
            <Button size="icon" variant={cameraOn ? "secondary" : "destructive"} className="rounded-full"
              onClick={() => { setCameraOn(!cameraOn); streamRef.current?.getVideoTracks().forEach(t => t.enabled = !cameraOn); }}>
              {cameraOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
            </Button>
            <Button size="icon" variant={micOn ? "secondary" : "destructive"} className="rounded-full"
              onClick={() => { setMicOn(!micOn); streamRef.current?.getAudioTracks().forEach(t => t.enabled = !micOn); }}>
              {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </Button>
            <Button size="icon" variant="destructive" className="rounded-full" onClick={handleMarkComplete}>
              <Phone className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main video area */}
        <div className="lg:col-span-2">
          <Card className="shadow-card">
            <CardContent className="p-0">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative">
                <div className="text-center space-y-3">
                  <Video className="h-16 w-16 text-muted-foreground/40 mx-auto" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">External Meeting Active</p>
                    <p className="text-xs text-muted-foreground/60">Video call running in separate window</p>
                    <Button variant="link" className="text-xs mt-1" onClick={() => window.open(mockMeetingLink, "_blank")}>
                      <ExternalLink className="h-3 w-3 mr-1" /> Re-open meeting link
                    </Button>
                  </div>
                </div>
                {/* Self view */}
                {cameraPermission === "granted" && (
                  <div className="absolute bottom-3 right-3 w-32 h-24 rounded-lg overflow-hidden border-2 border-background shadow-lg">
                    <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover scale-x-[-1]" />
                  </div>
                )}
                {/* Status badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge className="bg-destructive/90 text-destructive-foreground text-[10px] animate-pulse">● LIVE</Badge>
                  <Badge className="bg-muted/90 text-foreground text-[10px]">Recording</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Action buttons */}
          <div className="flex gap-3 mt-4">
            <Button variant="default" onClick={handleMarkComplete}>
              <CheckCircle2 className="h-4 w-4 mr-2" /> Mark Complete & Score
            </Button>
            <Button variant="outline" onClick={() => navigate(`/app/panel/scorecard/${interviewId}`)}>
              <ClipboardCheck className="h-4 w-4 mr-2" /> Open Scorecard
            </Button>
          </div>
        </div>

        {/* Right panel with tabs */}
        <div>
          <Tabs defaultValue="brief" className="w-full">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="brief" className="text-xs">Brief</TabsTrigger>
              <TabsTrigger value="questions" className="text-xs">Questions</TabsTrigger>
              <TabsTrigger value="notes" className="text-xs">Notes</TabsTrigger>
              <TabsTrigger value="score" className="text-xs">Score</TabsTrigger>
            </TabsList>

            <TabsContent value="brief" className="mt-3">
              <Card className="shadow-card">
                <CardContent className="p-4 space-y-3 text-xs">
                  <div className="flex justify-between"><span className="text-muted-foreground">Experience</span><span className="font-medium text-foreground">7 years</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Top Skill</span><Badge variant="outline" className="text-xs">React/TypeScript</Badge></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Match Score</span><span className="font-medium text-foreground">87%</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span className="text-foreground">Dubai, UAE</span></div>
                  <div className="p-2 rounded bg-accent/5 border border-accent/20 mt-2">
                    <p className="font-medium text-foreground mb-1">Round Objective</p>
                    <p className="text-muted-foreground">Deep technical assessment: React architecture, system design, TypeScript proficiency.</p>
                  </div>
                  <div className="p-2 rounded bg-destructive/5 border border-destructive/20">
                    <p className="font-medium text-foreground mb-1">Gaps to Probe</p>
                    <p className="text-muted-foreground">CI/CD experience, Cloud architecture depth</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="questions" className="mt-3 space-y-2">
              {suggestedQuestions.map((q, i) => (
                <div key={i} className="p-2 rounded border border-border/50 text-xs text-foreground hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => { navigator.clipboard.writeText(q); toast.success("Copied"); }}>
                  {q}
                </div>
              ))}
              <p className="text-[10px] text-muted-foreground text-center pt-1">Click to copy</p>
            </TabsContent>

            <TabsContent value="notes" className="mt-3">
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                placeholder="Type interview notes... Auto-saved with scorecard."
                className="min-h-[300px] resize-y" />
            </TabsContent>

            <TabsContent value="score" className="mt-3">
              <Card className="shadow-card">
                <CardContent className="p-4 space-y-3">
                  {["Technical", "Problem Solving", "Communication", "Role Fit", "Culture Fit"].map(cat => (
                    <div key={cat} className="flex items-center justify-between">
                      <span className="text-xs text-foreground">{cat}</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(v => (
                          <button key={v} className="h-7 w-7 rounded border border-border text-xs hover:bg-primary hover:text-primary-foreground transition-colors">
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => navigate(`/app/panel/scorecard/${interviewId}`)}>
                    Open Full Scorecard →
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
