import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, Trash2, HelpCircle, Loader2, RefreshCw, Briefcase, MapPin, Calendar, Star, AlertTriangle, ChevronDown, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface CandidateApplication {
  id: string;
  role: string;
  company: string;
  stage: string;
  interviewDate?: string;
  strengths: string[];
  missingInfo: string[];
}

// Mock candidate data
const MOCK_APPLICATIONS: CandidateApplication[] = [
  {
    id: "app-1",
    role: "Senior React Developer",
    company: "ProCurve Technologies",
    stage: "Interview 2 Scheduled",
    interviewDate: "Feb 22, 2:00 PM",
    strengths: ["React", "TypeScript", "System Design"],
    missingInfo: ["Notice period", "Salary expectation"],
  },
  {
    id: "app-2",
    role: "Full Stack Engineer",
    company: "ProCurve Technologies",
    stage: "AI Screened",
    strengths: ["Node.js", "React", "MongoDB"],
    missingInfo: ["Visa status", "Notice period"],
  },
  {
    id: "app-3",
    role: "Product Manager",
    company: "ProCurve Technologies",
    stage: "Applied",
    strengths: ["Roadmapping", "Agile", "Analytics"],
    missingInfo: ["Salary expectation"],
  },
];

const QUICK_ACTIONS = [
  "Give me likely interview questions",
  "Help me answer (STAR method)",
  "Mock interview now",
  "Explain company benefits",
  "My application status",
  "Salary negotiation tips",
];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/candidate-chat`;

export default function CandidateAICoach() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeApp, setActiveApp] = useState<CandidateApplication>(MOCK_APPLICATIONS[0]);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [helpSubject, setHelpSubject] = useState("");
  const [helpMessage, setHelpMessage] = useState("");
  const [helpTime, setHelpTime] = useState("");
  const [helpSent, setHelpSent] = useState(false);
  const [retryMsg, setRetryMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { t, dir } = useLanguage();
  const { profile, isDemo } = useAuth();
  const { toast } = useToast();

  const candidateName = profile?.name || "Suresh";

  // Build context-aware greeting
  const buildGreeting = useCallback((app: CandidateApplication): string => {
    let greeting = `Hi ${candidateName} 👋 I'm your AI Interview Coach for **${app.role}** at **${app.company}**.\n\n`;
    greeting += `I've already reviewed your application status: **${app.stage}**.\n\n`;
    if (app.interviewDate) {
      greeting += `📅 Your next interview is scheduled for **${app.interviewDate}**.\n\n`;
    }
    greeting += `Tell me what you want help with: interview questions, answers, confidence, salary negotiation, or HR policies.`;
    return greeting;
  }, [candidateName]);

  // Auto-greeting on mount
  useEffect(() => {
    setMessages([
      { role: "assistant", content: buildGreeting(activeApp), timestamp: new Date() },
    ]);
  }, []);

  // When application changes
  function handleAppChange(appId: string) {
    const app = MOCK_APPLICATIONS.find(a => a.id === appId);
    if (!app) return;
    setActiveApp(app);
    setMessages([
      { role: "assistant", content: buildGreeting(app), timestamp: new Date() },
    ]);
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Build context string for the AI
  function getContextBlock(): string {
    return `\n\nCANDIDATE CONTEXT (use this, do NOT ask again):\n- Name: ${candidateName}\n- Applied Role: ${activeApp.role}\n- Company: ${activeApp.company}\n- Stage: ${activeApp.stage}\n- Interview: ${activeApp.interviewDate || "Not yet scheduled"}\n- Key Strengths: ${activeApp.strengths.join(", ")}\n- Missing Info: ${activeApp.missingInfo.join(", ")}\n- Years of Experience: 6 years (approximate)`;
  }

  async function handleSend(text?: string) {
    const msg = (text || input).trim();
    if (!msg || isLoading) return;
    setInput("");
    setRetryMsg(null);

    const userMsg: Message = { role: "user", content: msg, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    let assistantSoFar = "";
    const upsertAssistant = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant" && last.timestamp.getTime() === 0) {
          return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantSoFar } : m);
        }
        return [...prev, { role: "assistant", content: assistantSoFar, timestamp: new Date(0) }];
      });
    };

    // Build chat history without the greeting (keep only user/assistant exchanges)
    const chatHistory = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: chatHistory,
          context: getContextBlock(),
          demo: isDemo || true,
        }),
      });

      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        throw new Error(data.error || "AI service unavailable");
      }

      if (!resp.body) throw new Error("No response body");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) upsertAssistant(content);
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      setIsLoading(false);
      setMessages(prev => prev.map((m, i) =>
        i === prev.length - 1 && m.timestamp.getTime() === 0
          ? { ...m, timestamp: new Date() }
          : m
      ));
    } catch (e) {
      console.error("AI Coach error:", e);
      setIsLoading(false);
      setRetryMsg(msg);
      const fallback = "I'm having trouble connecting right now. Please try again in a moment.";
      setMessages(prev => [...prev, { role: "assistant", content: fallback, timestamp: new Date() }]);
    }
  }

  function clearChat() {
    setShowClearConfirm(false);
    setMessages([
      { role: "assistant", content: buildGreeting(activeApp), timestamp: new Date() },
    ]);
    setRetryMsg(null);
  }

  function submitHelp() {
    setHelpSent(true);
    toast({
      title: "Help Request Sent",
      description: `Ticket #HR-${Math.floor(1000 + Math.random() * 9000)} created. Your recruiter will respond shortly.`,
    });
  }

  function formatTime(d: Date) {
    if (d.getTime() === 0) return "";
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  const hasNoApp = MOCK_APPLICATIONS.length === 0;

  if (hasNoApp) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-120px)] text-center px-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
          <Briefcase className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Active Application Found</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Please apply to a role to unlock interview coaching. Your AI assistant will help you prepare once you have an active application.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-[calc(100vh-120px)]"
      dir={dir}
    >
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-xl border border-border bg-card px-4 py-3 shadow-card">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
              <Bot className="h-5 w-5 text-accent-foreground" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-card" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground">AI Interview Coach</h3>
            <p className="text-[11px] text-muted-foreground">Your Hiring Partner · <span className="text-green-500">Online</span></p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Application selector */}
          {MOCK_APPLICATIONS.length > 1 && (
            <Select value={activeApp.id} onValueChange={handleAppChange}>
              <SelectTrigger className="h-8 w-[180px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MOCK_APPLICATIONS.map(app => (
                  <SelectItem key={app.id} value={app.id} className="text-xs">
                    {app.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <button onClick={() => setShowClearConfirm(true)} className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted transition-colors" title="Clear chat">
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Context chips */}
      <div className="flex items-center gap-2 px-4 py-2 border-x border-border bg-muted/30 overflow-x-auto">
        <Badge variant="outline" className="shrink-0 text-[10px] gap-1">
          <Briefcase className="h-3 w-3" /> {activeApp.role}
        </Badge>
        <Badge variant="outline" className="shrink-0 text-[10px] gap-1">
          <MapPin className="h-3 w-3" /> {activeApp.stage}
        </Badge>
        {activeApp.interviewDate && (
          <Badge variant="outline" className="shrink-0 text-[10px] gap-1">
            <Calendar className="h-3 w-3" /> {activeApp.interviewDate}
          </Badge>
        )}
        <Badge variant="outline" className="shrink-0 text-[10px] gap-1">
          <Star className="h-3 w-3" /> {activeApp.strengths.slice(0, 3).join(", ")}
        </Badge>
        {activeApp.missingInfo.length > 0 && (
          <Badge variant="outline" className="shrink-0 text-[10px] gap-1 border-orange-500/30 text-orange-500">
            <AlertTriangle className="h-3 w-3" /> Missing: {activeApp.missingInfo.join(", ")}
          </Badge>
        )}
      </div>

      {/* Chat body */}
      <div
        className="flex-1 overflow-y-auto border-x border-border px-4 py-4 space-y-3"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundColor: "hsl(var(--background))",
        }}
      >
        {/* Date separator */}
        <div className="flex justify-center">
          <span className="rounded-full bg-muted/80 px-3 py-1 text-[10px] text-muted-foreground font-medium">
            {new Date().toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}
          </span>
        </div>

        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`relative max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                msg.role === "user"
                  ? "bg-accent text-accent-foreground rounded-br-md"
                  : "bg-card border border-border text-foreground rounded-bl-md"
              }`}>
                {msg.role === "assistant" ? (
                  <div className="prose prose-sm max-w-none dark:prose-invert [&_p]:mb-1 [&_ul]:mt-1 [&_li]:text-sm">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p>{msg.content}</p>
                )}
                <p className={`text-[10px] mt-1 ${msg.role === "user" ? "text-accent-foreground/60" : "text-muted-foreground"} text-right`}>
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md bg-card border border-border px-4 py-3 shadow-sm">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="h-2 w-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="h-2 w-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        {/* Retry button */}
        {retryMsg && !isLoading && (
          <div className="flex justify-center">
            <Button variant="outline" size="sm" onClick={() => { setRetryMsg(null); handleSend(retryMsg); }} className="gap-2">
              <RefreshCw className="h-3 w-3" /> Retry
            </Button>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick action chips */}
      {messages.length <= 1 && (
        <div className="border-x border-border bg-card/50 px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {QUICK_ACTIONS.map(chip => (
              <button
                key={chip}
                onClick={() => handleSend(chip)}
                className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent/10 hover:border-accent/50 transition-all"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input bar */}
      <div className="rounded-b-xl border border-border bg-card px-3 py-3">
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask me anything about your interview..."
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 h-10 rounded-full border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground hover:brightness-110 transition disabled:opacity-30"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </form>
        <div className="flex items-center justify-between mt-2 px-1">
          <button onClick={() => { setHelpSent(false); setHelpSubject(""); setHelpMessage(""); setHelpTime(""); setShowHelpModal(true); }} className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-accent transition-colors">
            <HelpCircle className="h-3.5 w-3.5" />
            Request help from recruiter
          </button>
          <p className="text-[10px] text-muted-foreground">Powered by AI</p>
        </div>
      </div>

      {/* Clear chat confirmation */}
      <AlertDialog open={showClearConfirm} onOpenChange={setShowClearConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear chat history?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove all messages and start a fresh conversation. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={clearChat}>Clear Chat</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Help request modal */}
      <Dialog open={showHelpModal} onOpenChange={setShowHelpModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Request Help from Recruiter</DialogTitle>
          </DialogHeader>
          {!helpSent ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Subject</label>
                <Input
                  value={helpSubject}
                  onChange={e => setHelpSubject(e.target.value)}
                  placeholder="e.g., Interview reschedule, Salary query"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
                <Textarea
                  value={helpMessage}
                  onChange={e => setHelpMessage(e.target.value)}
                  placeholder="Describe what you need help with..."
                  rows={4}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Preferred Contact Time</label>
                <Input
                  value={helpTime}
                  onChange={e => setHelpTime(e.target.value)}
                  placeholder="e.g., Weekdays 10 AM - 2 PM"
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowHelpModal(false)}>Cancel</Button>
                <Button onClick={submitHelp} disabled={!helpSubject.trim() || !helpMessage.trim()}>Submit Request</Button>
              </DialogFooter>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 mx-auto mb-3">
                <Sparkles className="h-6 w-6 text-green-500" />
              </div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Request Sent Successfully!</h4>
              <p className="text-xs text-muted-foreground mb-2">
                Ticket #{`HR-${Math.floor(1000 + Math.random() * 9000)}`}
              </p>
              <Badge variant="outline" className="text-xs">Sent to recruiter — awaiting response</Badge>
              <div className="mt-4">
                <Button variant="outline" size="sm" onClick={() => setShowHelpModal(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}

