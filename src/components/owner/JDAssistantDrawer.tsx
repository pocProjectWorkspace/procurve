import { useState, useRef, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, Send, Sparkles, Shield, Target, ListChecks, Loader2 } from "lucide-react";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import type { JDSection } from "./JDSectionEditor";

interface JDAssistantDrawerProps {
  sections: JDSection[];
  context: {
    role_title: string;
    org: string;
    dept: string;
    location: string;
    experience_level: string;
    employment_type: string;
    skills?: string[];
    budget_band?: string;
  };
  onUpdateSections: (sections: JDSection[]) => void;
  onApplySkills?: (skills: any[]) => void;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const EDGE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/jd-assistant`;

async function callJDAssistant(body: any) {
  const resp = await fetch(EDGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(body),
  });
  if (resp.status === 429) {
    toast.error("Rate limit exceeded. Please wait a moment.");
    throw new Error("Rate limited");
  }
  if (resp.status === 402) {
    toast.error("AI credits exhausted. Please add credits.");
    throw new Error("Credits exhausted");
  }
  if (!resp.ok) throw new Error("AI service error");
  return resp;
}

async function streamChat(body: any, onDelta: (t: string) => void, onDone: () => void) {
  const resp = await callJDAssistant(body);
  if (!resp.body) throw new Error("No stream");
  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let done = false;
  while (!done) {
    const { done: d, value } = await reader.read();
    if (d) break;
    buffer += decoder.decode(value, { stream: true });
    let idx: number;
    while ((idx = buffer.indexOf("\n")) !== -1) {
      let line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 1);
      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (!line.startsWith("data: ")) continue;
      const json = line.slice(6).trim();
      if (json === "[DONE]") { done = true; break; }
      try {
        const p = JSON.parse(json);
        const c = p.choices?.[0]?.delta?.content;
        if (c) onDelta(c);
      } catch { buffer = line + "\n" + buffer; break; }
    }
  }
  onDone();
}

const quickPrompts = [
  { label: "Improve JD", icon: Sparkles, prompt: "Review this JD and suggest specific improvements for clarity and completeness." },
  { label: "Suggest Skills", icon: Target, prompt: "Generate a categorized skill list with weights for this role." },
  { label: "Bias Check", icon: Shield, prompt: "Scan this JD for biased or non-inclusive language and suggest alternatives." },
  { label: "Generate KPIs", icon: ListChecks, prompt: "Create 5-8 measurable KPIs/success metrics for this role." },
];

export default function JDAssistantDrawer({ sections, context, onUpdateSections, onApplySkills }: JDAssistantDrawerProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: ChatMessage = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    let assistantSoFar = "";
    const upsert = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => (i === prev.length - 1 ? { ...m, content: assistantSoFar } : m));
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    try {
      await streamChat(
        {
          action: "chat",
          context: { ...context, sections },
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        },
        upsert,
        () => setLoading(false)
      );
    } catch {
      setLoading(false);
    }
  };

  const runAction = async (action: string) => {
    setLoading(true);
    try {
      const resp = await callJDAssistant({
        action,
        context: { ...context, sections },
      });
      const data = await resp.json();
      let result = data.result;

      // Try parse JSON from result
      if (typeof result === "string") {
        try {
          const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
          result = JSON.parse(cleaned);
        } catch { /* keep as string */ }
      }

      if (action === "improve_jd" && Array.isArray(result)) {
        const updated = sections.map((s) => {
          const imp = result.find((r: any) => r.section_key === s.key);
          if (imp?.improved_content && !s.locked) {
            return { ...s, content: imp.improved_content };
          }
          return s;
        });
        onUpdateSections(updated);
        toast.success("JD improvements applied!");
      } else if (action === "suggest_skills" && Array.isArray(result)) {
        onApplySkills?.(result);
        toast.success("Skills generated! Check the Skill Weights page.");
      } else if (action === "bias_check") {
        const flagged = result?.flagged_words || [];
        if (flagged.length === 0) {
          toast.success("No bias detected! Score: " + (result?.overall_score || 100) + "/100");
        } else {
          toast.warning(`${flagged.length} biased terms found. Review suggestions in chat.`);
          const biasMsg = flagged.map((f: any) => `• **${f.word}** → ${f.suggestion} (${f.reason})`).join("\n");
          setMessages((prev) => [...prev, { role: "assistant", content: `## Bias Check Results\n\nScore: ${result?.overall_score}/100\n\n${biasMsg}` }]);
        }
      }
    } catch {
      toast.error("AI action failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="fixed bottom-6 right-6 z-50 rounded-full h-14 w-14 shadow-lg bg-accent text-accent-foreground hover:bg-accent/90">
          <Bot className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-accent" /> JD Assistant
          </SheetTitle>
        </SheetHeader>

        <Tabs defaultValue="chat" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="mx-4 mt-2">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="actions">Quick Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 flex flex-col overflow-hidden m-0 p-0">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground text-sm py-8">
                  <Bot className="h-10 w-10 mx-auto mb-3 opacity-40" />
                  <p className="font-medium">Hi! I'm your JD Assistant.</p>
                  <p className="mt-1">Ask me anything about your job description or use quick prompts below.</p>
                  <div className="flex flex-wrap gap-2 mt-4 justify-center">
                    {quickPrompts.map((qp) => (
                      <Badge
                        key={qp.label}
                        className="cursor-pointer hover:bg-accent/20 transition-colors"
                        variant="outline"
                        onClick={() => sendMessage(qp.prompt)}
                      >
                        <qp.icon className="h-3 w-3 mr-1" /> {qp.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))}
              {loading && messages[messages.length - 1]?.role !== "assistant" && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg px-3 py-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="border-t p-4">
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about the JD..."
                  className="resize-none"
                  rows={2}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                />
                <Button onClick={() => sendMessage(input)} disabled={loading || !input.trim()} size="icon" className="shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="actions" className="flex-1 overflow-y-auto p-4 m-0">
            <div className="space-y-3">
              <Card className="shadow-card">
                <CardContent className="p-4 space-y-3">
                  <h3 className="font-semibold text-sm">AI Actions</h3>
                  <p className="text-xs text-muted-foreground">These actions directly modify your JD or generate outputs.</p>
                  <div className="grid grid-cols-1 gap-2">
                    <Button variant="outline" className="justify-start" onClick={() => runAction("improve_jd")} disabled={loading}>
                      <Sparkles className="h-4 w-4 mr-2" /> Improve Entire JD
                    </Button>
                    <Button variant="outline" className="justify-start" onClick={() => runAction("suggest_skills")} disabled={loading}>
                      <Target className="h-4 w-4 mr-2" /> Generate Skills + Weights
                    </Button>
                    <Button variant="outline" className="justify-start" onClick={() => runAction("bias_check")} disabled={loading}>
                      <Shield className="h-4 w-4 mr-2" /> Run Bias Check
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-4 space-y-3">
                  <h3 className="font-semibold text-sm">Chat Prompts</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      "Add responsibilities for this role",
                      "Make it UAE market friendly",
                      "Give 10 interview questions",
                      "Create KPIs for this role",
                      "Rewrite in more formal tone",
                      "Suggest must-have vs nice-to-have skills",
                    ].map((prompt) => (
                      <Button
                        key={prompt}
                        variant="ghost"
                        className="justify-start text-xs h-auto py-2"
                        onClick={() => {
                          sendMessage(prompt);
                          // Switch to chat tab
                        }}
                      >
                        {prompt}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
