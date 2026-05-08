import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { psychometricQuestions, defaultJDSections, orgList, departmentList, biasWords, roleTemplates } from "@/data/ownerMockData";
import { ArrowLeft, ArrowRight, Check, Sparkles, Plus, Trash2, Send, Save, AlertTriangle, Zap, FileText, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const steps = ["Role Basics", "AI JD Generation", "Skill Weighting", "Psychometric Questions", "Interview Rounds", "Review & Submit"];

interface SkillEntry { name: string; weight: number; mustHave: boolean; minYears: number; notes: string; category: string; }
interface RoundEntry { name: string; panelMembers: string[]; competencies: string[]; duration: number; mode: string; scorecardTemplate: string; }

const skillCategories = ["Core Tech", "Domain", "Soft Skills"];

export default function CreateRequisition() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  // Step 1
  const [basics, setBasics] = useState({ org: "", department: "", roleTitle: "", location: "", employmentType: "full_time", experienceLevel: "mid", budgetMin: "", budgetMax: "", budgetCurrency: "AED", priority: "medium", targetJoinDate: "" });

  // Step 2
  const [jdSections, setJdSections] = useState(defaultJDSections.map(s => ({ ...s })));
  const [jdGenerating, setJdGenerating] = useState(false);

  // Step 3
  const [skills, setSkills] = useState<SkillEntry[]>([
    { name: "React", weight: 8, mustHave: true, minYears: 3, notes: "", category: "Core Tech" },
    { name: "TypeScript", weight: 7, mustHave: true, minYears: 2, notes: "", category: "Core Tech" },
    { name: "Node.js", weight: 5, mustHave: false, minYears: 1, notes: "", category: "Core Tech" },
    { name: "Communication", weight: 6, mustHave: false, minYears: 0, notes: "", category: "Soft Skills" },
  ]);

  // Step 4
  const [psychAnswers, setPsychAnswers] = useState<Record<string, string | string[]>>({});

  // Step 5
  const [rounds, setRounds] = useState<RoundEntry[]>([
    { name: "Technical Round", panelMembers: [], competencies: ["React", "TypeScript"], duration: 60, mode: "video", scorecardTemplate: "Technical" },
  ]);

  // Autosave
  const autosave = useCallback(() => {
    setLastSaved(new Date().toLocaleTimeString());
  }, []);

  useEffect(() => {
    const timer = setInterval(autosave, 30000);
    return () => clearInterval(timer);
  }, [autosave]);

  // Bias detection
  const detectBias = (text: string): string[] => {
    return biasWords.filter(w => text.toLowerCase().includes(w.toLowerCase()));
  };

  const allJDText = jdSections.map(s => s.content).join(" ");
  const detectedBias = detectBias(allJDText);

  // Apply role template
  const applyTemplate = (template: typeof roleTemplates[0]) => {
    setBasics(b => ({ ...b, roleTitle: template.name }));
    setSkills(template.skills.map((s, i) => ({ name: s, weight: 7, mustHave: i < 3, minYears: 2, notes: "", category: i < 3 ? "Core Tech" : "Domain" })));
    setRounds(template.rounds.map(r => ({ name: r, panelMembers: [], competencies: [], duration: r.includes("HR") ? 30 : 60, mode: "video", scorecardTemplate: r.includes("Technical") || r.includes("Case") ? "Technical" : r.includes("HR") ? "HR" : "Manager" })));
    toast.success(`Template "${template.name}" applied`);
  };

  const generateJD = () => {
    setJdGenerating(true);
    setTimeout(() => {
      setJdSections([
        { key: "summary", title: "Role Summary", content: `We are looking for a ${basics.experienceLevel} ${basics.roleTitle || "Software Engineer"} to join our ${basics.department || "Engineering"} team in ${basics.location || "Dubai"}. This role involves building scalable applications and collaborating with cross-functional teams.` },
        { key: "responsibilities", title: "Responsibilities", content: "• Design and develop high-quality software solutions\n• Collaborate with product managers and designers\n• Write clean, maintainable, and well-tested code\n• Participate in code reviews and architecture discussions\n• Mentor junior developers and contribute to engineering culture" },
        { key: "required_skills", title: "Required Skills", content: "• Strong proficiency in React, TypeScript, and modern JavaScript\n• Experience with RESTful APIs and microservices\n• Understanding of CI/CD pipelines\n• Strong problem-solving and communication skills" },
        { key: "nice_to_have", title: "Nice-to-Have Skills", content: "• Experience with cloud platforms (AWS/GCP/Azure)\n• Knowledge of containerization (Docker, Kubernetes)\n• Familiarity with agile methodologies" },
        { key: "tech_stack", title: "Tools & Tech Stack", content: "React, TypeScript, Node.js, PostgreSQL, Docker, AWS, Git, Jira" },
        { key: "education", title: "Education", content: "Bachelor's degree in Computer Science or related field, or equivalent practical experience" },
        { key: "soft_skills", title: "Soft Skills", content: "• Excellent communication and teamwork\n• Self-motivated and proactive\n• Strong analytical thinking\n• Adaptability and willingness to learn" },
      ]);
      setJdGenerating(false);
      toast.success("JD generated successfully!");
    }, 2000);
  };

  const generateInterviewPlan = () => {
    const planRounds: RoundEntry[] = [
      { name: "Technical Screening", panelMembers: ["John Smith"], competencies: skills.filter(s => s.category === "Core Tech").map(s => s.name), duration: 45, mode: "video", scorecardTemplate: "Technical" },
      { name: "System Design", panelMembers: ["Sarah Ahmed"], competencies: ["System Design", "Problem Solving"], duration: 60, mode: "video", scorecardTemplate: "Technical" },
      { name: "Manager Round", panelMembers: ["Lisa Park"], competencies: skills.filter(s => s.category === "Soft Skills").map(s => s.name).concat(["Leadership"]), duration: 45, mode: "onsite", scorecardTemplate: "Manager" },
      { name: "HR Round", panelMembers: ["Ali Hassan"], competencies: ["Culture Fit", "Communication"], duration: 30, mode: "video", scorecardTemplate: "HR" },
    ];
    setRounds(planRounds);
    toast.success("Interview plan generated based on skills!");
  };

  const next = () => { autosave(); setStep(s => Math.min(s + 1, steps.length - 1)); };
  const prev = () => setStep(s => Math.max(s - 1, 0));

  // Validation checklist for review
  const checks = [
    { label: "Role title set", pass: !!basics.roleTitle },
    { label: "Budget defined", pass: !!basics.budgetMin && !!basics.budgetMax },
    { label: "JD generated", pass: jdSections.some(s => s.content.length > 10) },
    { label: "Skills weighted", pass: skills.filter(s => s.name).length >= 3 },
    { label: "Panel assigned", pass: rounds.some(r => r.panelMembers.length > 0) },
    { label: "Psychometrics answered", pass: Object.keys(psychAnswers).length >= 6 },
  ];
  const allPassed = checks.every(c => c.pass);

  const totalWeight = skills.reduce((sum, s) => sum + s.weight, 0);
  const mustHaves = skills.filter(s => s.mustHave);

  const handleSubmit = () => {
    toast.success("Requisition submitted for HR Head approval!");
    navigate("/app/owner/requisitions");
  };

  return (
    <div className="space-y-6 animate-in max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate("/app/owner/requisitions")}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Create Requisition</h1>
            <p className="text-muted-foreground">Step {step + 1} of {steps.length}: {steps[step]}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {lastSaved && <span className="text-xs text-muted-foreground">Autosaved {lastSaved}</span>}
          <Button variant="outline" size="sm" onClick={() => { autosave(); toast.success("Draft saved"); }}>
            <Save className="h-3 w-3 mr-1" /> Save
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-1">
        {steps.map((s, i) => (
          <button key={s} onClick={() => setStep(i)} className={`flex-1 h-2 rounded-full transition-colors ${i <= step ? "bg-accent" : "bg-muted"}`} />
        ))}
      </div>

      {/* Step 1: Role Basics */}
      {step === 0 && (
        <div className="space-y-4">
          {/* Role Templates */}
          <Card className="shadow-card border-accent/20">
            <CardContent className="p-4">
              <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2"><Zap className="h-4 w-4 text-accent" /> Quick Start — Role Templates</p>
              <div className="flex flex-wrap gap-2">
                {roleTemplates.map(t => (
                  <Button key={t.name} variant="outline" size="sm" onClick={() => applyTemplate(t)}>{t.name}</Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader><CardTitle>Role Basics</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Organization</Label>
                  <Select value={basics.org} onValueChange={v => setBasics({ ...basics, org: v })}>
                    <SelectTrigger><SelectValue placeholder="Select org" /></SelectTrigger>
                    <SelectContent>
                      {orgList.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select value={basics.department} onValueChange={v => setBasics({ ...basics, department: v })}>
                    <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                    <SelectContent>
                      {departmentList.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Role Title</Label>
                  <Input value={basics.roleTitle} onChange={e => setBasics({ ...basics, roleTitle: e.target.value })} placeholder="e.g. Senior React Developer" />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Select value={basics.location} onValueChange={v => setBasics({ ...basics, location: v })}>
                    <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
                    <SelectContent>
                      {["Dubai", "Abu Dhabi", "Sharjah", "Remote", "Hybrid"].map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Employment Type</Label>
                  <Select value={basics.employmentType} onValueChange={v => setBasics({ ...basics, employmentType: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full_time">Full-Time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="part_time">Part-Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Experience Level</Label>
                  <Select value={basics.experienceLevel} onValueChange={v => setBasics({ ...basics, experienceLevel: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="junior">Junior</SelectItem>
                      <SelectItem value="mid">Mid</SelectItem>
                      <SelectItem value="senior">Senior</SelectItem>
                      <SelectItem value="lead">Lead</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Budget Min ({basics.budgetCurrency})</Label>
                  <Input type="number" value={basics.budgetMin} onChange={e => setBasics({ ...basics, budgetMin: e.target.value })} placeholder="e.g. 20000" />
                </div>
                <div className="space-y-2">
                  <Label>Budget Max ({basics.budgetCurrency})</Label>
                  <Input type="number" value={basics.budgetMax} onChange={e => setBasics({ ...basics, budgetMax: e.target.value })} placeholder="e.g. 35000" />
                </div>
                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select value={basics.priority} onValueChange={v => setBasics({ ...basics, priority: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Target Join Date</Label>
                  <Input type="date" value={basics.targetJoinDate} onChange={e => setBasics({ ...basics, targetJoinDate: e.target.value })} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 2: AI JD Generation */}
      {step === 1 && (
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>AI JD Generation</CardTitle>
              <Button onClick={generateJD} disabled={jdGenerating} className="bg-accent text-accent-foreground">
                <Sparkles className="h-4 w-4 mr-2" /> {jdGenerating ? "Generating..." : "Generate JD with AI"}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {jdSections.map((section, i) => (
              <div key={section.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="font-semibold">{section.title}</Label>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => toast.success(`${section.title} regenerated`)}><RefreshCw className="h-3 w-3" /></Button>
                    <Button size="sm" variant="ghost" onClick={() => setJdSections(jdSections.filter((_, idx) => idx !== i))}><Trash2 className="h-3 w-3" /></Button>
                  </div>
                </div>
                <Textarea value={section.content} onChange={e => { const u = [...jdSections]; u[i] = { ...u[i], content: e.target.value }; setJdSections(u); }} rows={4} placeholder={`Enter ${section.title.toLowerCase()}...`} />
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => setJdSections([...jdSections, { key: `custom_${Date.now()}`, title: "New Section", content: "" }])}>
              <Plus className="h-4 w-4 mr-1" /> Add Section
            </Button>

            {/* Bias Scanner */}
            {detectedBias.length > 0 && (
              <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="p-4">
                  <p className="text-sm font-semibold text-destructive flex items-center gap-2"><AlertTriangle className="h-4 w-4" /> Bias Language Detected</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {detectedBias.map(w => <Badge key={w} className="bg-destructive/20 text-destructive">{w}</Badge>)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Consider replacing these terms with inclusive alternatives</p>
                </CardContent>
              </Card>
            )}

            {/* Quality Score */}
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <p className="text-sm font-semibold text-foreground mb-2">JD Quality Score</p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Clarity", score: jdSections.some(s => s.content) ? 85 : 0 },
                    { label: "Completeness", score: Math.round(jdSections.filter(s => s.content.length > 10).length / jdSections.length * 100) },
                    { label: "Bias Check", score: detectedBias.length === 0 ? 100 : Math.max(0, 100 - detectedBias.length * 15) },
                  ].map(q => (
                    <div key={q.label} className="text-center">
                      <p className={`text-xl font-bold ${q.score >= 80 ? "text-accent" : q.score >= 50 ? "text-gold" : "text-destructive"}`}>{q.score}%</p>
                      <p className="text-xs text-muted-foreground">{q.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Skill Weighting */}
      {step === 2 && (
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Skill Weighting</CardTitle>
              <Button size="sm" variant="outline" onClick={() => setSkills([...skills, { name: "", weight: 5, mustHave: false, minYears: 0, notes: "", category: "Core Tech" }])}>
                <Plus className="h-4 w-4 mr-1" /> Add Skill
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {skillCategories.map(cat => {
              const catSkills = skills.filter(s => s.category === cat);
              if (catSkills.length === 0) return null;
              return (
                <div key={cat}>
                  <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge variant="outline">{cat}</Badge>
                    <span className="text-xs text-muted-foreground">({catSkills.length} skills)</span>
                  </p>
                  <div className="space-y-3">
                    {catSkills.map((skill) => {
                      const i = skills.indexOf(skill);
                      return (
                        <div key={i} className="p-4 rounded-lg border border-border space-y-3">
                          <div className="flex items-center gap-4">
                            <Input className="flex-1" value={skill.name} onChange={e => { const u = [...skills]; u[i] = { ...u[i], name: e.target.value }; setSkills(u); }} placeholder="Skill name" />
                            <Select value={skill.category} onValueChange={v => { const u = [...skills]; u[i] = { ...u[i], category: v }; setSkills(u); }}>
                              <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
                              <SelectContent>{skillCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                            </Select>
                            <div className="flex items-center gap-2">
                              <Switch checked={skill.mustHave} onCheckedChange={v => { const u = [...skills]; u[i] = { ...u[i], mustHave: v }; setSkills(u); }} />
                              <Label className="text-sm whitespace-nowrap">{skill.mustHave ? "Must-have ★" : "Nice-to-have"}</Label>
                            </div>
                            <Button size="sm" variant="ghost" onClick={() => setSkills(skills.filter((_, idx) => idx !== i))}><Trash2 className="h-4 w-4" /></Button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label className="text-xs">Weight: {skill.weight}/10</Label>
                              <Slider value={[skill.weight]} onValueChange={([v]) => { const u = [...skills]; u[i] = { ...u[i], weight: v }; setSkills(u); }} min={1} max={10} step={1} />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs">Min Years</Label>
                              <Input type="number" min={0} value={skill.minYears} onChange={e => { const u = [...skills]; u[i] = { ...u[i], minYears: parseInt(e.target.value) || 0 }; setSkills(u); }} />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs">Notes</Label>
                              <Input value={skill.notes} onChange={e => { const u = [...skills]; u[i] = { ...u[i], notes: e.target.value }; setSkills(u); }} placeholder="Optional notes" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Score Preview */}
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">Scoring Impact Preview</p>
                    <p className="text-xs text-muted-foreground mt-1">Must-have missing → auto cap at 60% • Weight determines % contribution</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-accent">{totalWeight}</p>
                    <p className="text-xs text-muted-foreground">Total Points • {mustHaves.length} must-haves</p>
                  </div>
                </div>
                <Progress value={Math.min(100, (skills.filter(s => s.name).length / 8) * 100)} className="h-1.5 mt-3" />
                <p className="text-xs text-muted-foreground mt-1">Coverage: {skills.filter(s => s.name).length} of 8 recommended skills</p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Psychometric Questions */}
      {step === 3 && (
        <Card className="shadow-card">
          <CardHeader><CardTitle>Psychometric Leading Questions</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {psychometricQuestions.map(q => (
              <div key={q.key} className="p-4 rounded-lg border border-border space-y-2">
                <Label className="font-medium">{q.label}</Label>
                {q.type === "select" && (
                  <Select value={(psychAnswers[q.key] as string) || ""} onValueChange={v => setPsychAnswers({ ...psychAnswers, [q.key]: v })}>
                    <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                    <SelectContent>{q.options?.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                  </Select>
                )}
                {q.type === "slider" && (
                  <div className="space-y-1">
                    <Slider value={[parseInt(psychAnswers[q.key] as string) || 5]} onValueChange={([v]) => setPsychAnswers({ ...psychAnswers, [q.key]: String(v) })} min={q.min || 1} max={q.max || 10} step={1} />
                    <div className="flex justify-between text-xs text-muted-foreground"><span>Process-oriented</span><span>Value: {psychAnswers[q.key] || 5}</span><span>Speed-oriented</span></div>
                  </div>
                )}
                {q.type === "multiselect" && (
                  <div className="flex flex-wrap gap-2">
                    {q.options?.map(o => {
                      const selected = ((psychAnswers[q.key] as string[]) || []).includes(o);
                      return (
                        <Badge key={o} variant={selected ? "default" : "outline"} className={`cursor-pointer ${selected ? "bg-accent text-accent-foreground" : ""}`}
                          onClick={() => {
                            const current = (psychAnswers[q.key] as string[]) || [];
                            const updated = selected ? current.filter(c => c !== o) : current.length < 3 ? [...current, o] : current;
                            setPsychAnswers({ ...psychAnswers, [q.key]: updated });
                          }}>{o}</Badge>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {/* AI Persona Summary */}
            {Object.keys(psychAnswers).length >= 6 && (
              <Card className="border-accent/20 bg-accent/5">
                <CardContent className="p-4">
                  <p className="text-sm font-semibold text-foreground flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" /> Ideal Candidate Persona</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    A {psychAnswers.collaboration_style || "collaborative"} professional with {psychAnswers.ambiguity_tolerance || "medium"} ambiguity tolerance,
                    who thrives in {psychAnswers.work_mode || "hybrid"} environments. They demonstrate {psychAnswers.ownership_level || "ownership"}-level accountability
                    and {psychAnswers.resilience_under_pressure || "medium"} resilience under pressure. Ideal for {psychAnswers.problem_type || "building new"} initiatives
                    with {psychAnswers.communication_intensity || "medium"} communication demands.
                  </p>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 5: Interview Rounds */}
      {step === 4 && (
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Interview Rounds & Panel Mapping</CardTitle>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-accent text-accent" onClick={generateInterviewPlan}>
                  <Zap className="h-4 w-4 mr-1" /> Auto-Generate Plan
                </Button>
                <Button size="sm" variant="outline" onClick={() => setRounds([...rounds, { name: "", panelMembers: [], competencies: [], duration: 60, mode: "video", scorecardTemplate: "General" }])}>
                  <Plus className="h-4 w-4 mr-1" /> Add Round
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Timeline Preview */}
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <p className="text-sm font-semibold text-foreground mb-3">Interview Pipeline</p>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {rounds.map((r, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="flex flex-col items-center min-w-[90px]">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold">{i + 1}</div>
                        <p className="text-xs text-foreground mt-1 text-center truncate max-w-[80px]">{r.name || `Round ${i + 1}`}</p>
                        <p className="text-xs text-muted-foreground">{r.duration}min • {r.mode}</p>
                      </div>
                      {i < rounds.length - 1 && <div className="w-8 h-0.5 bg-border shrink-0" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {rounds.map((round, i) => (
              <div key={i} className="p-4 rounded-lg border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <Badge className="bg-primary text-primary-foreground">Round {i + 1}</Badge>
                  {rounds.length > 1 && <Button size="sm" variant="ghost" onClick={() => setRounds(rounds.filter((_, idx) => idx !== i))}><Trash2 className="h-4 w-4" /></Button>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label className="text-xs">Round Name</Label><Input value={round.name} onChange={e => { const u = [...rounds]; u[i] = { ...u[i], name: e.target.value }; setRounds(u); }} placeholder="e.g. Technical Round" /></div>
                  <div className="space-y-2"><Label className="text-xs">Duration (min)</Label><Input type="number" value={round.duration} onChange={e => { const u = [...rounds]; u[i] = { ...u[i], duration: parseInt(e.target.value) || 60 }; setRounds(u); }} /></div>
                  <div className="space-y-2">
                    <Label className="text-xs">Mode</Label>
                    <Select value={round.mode} onValueChange={v => { const u = [...rounds]; u[i] = { ...u[i], mode: v }; setRounds(u); }}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent><SelectItem value="video">Video Call</SelectItem><SelectItem value="onsite">Onsite</SelectItem><SelectItem value="phone">Phone</SelectItem></SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Scorecard Template</Label>
                    <Select value={round.scorecardTemplate} onValueChange={v => { const u = [...rounds]; u[i] = { ...u[i], scorecardTemplate: v }; setRounds(u); }}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent><SelectItem value="Technical">Technical</SelectItem><SelectItem value="Manager">Manager</SelectItem><SelectItem value="HR">HR</SelectItem><SelectItem value="General">General</SelectItem></SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Competency Focus</Label>
                  <div className="flex flex-wrap gap-2">
                    {skills.filter(s => s.name).map(s => {
                      const selected = round.competencies.includes(s.name);
                      return <Badge key={s.name} variant={selected ? "default" : "outline"} className={`cursor-pointer ${selected ? "bg-accent text-accent-foreground" : ""}`}
                        onClick={() => { const u = [...rounds]; u[i] = { ...u[i], competencies: selected ? round.competencies.filter(c => c !== s.name) : [...round.competencies, s.name] }; setRounds(u); }}>{s.name}</Badge>;
                    })}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Panel Members</Label>
                  <div className="flex flex-wrap gap-2">
                    {["John Smith", "Sarah Ahmed", "Mike Chen", "Lisa Park", "Ali Hassan", "Fatima Al-Rashid", "David Kim", "Priya Sharma"].map(name => {
                      const selected = round.panelMembers.includes(name);
                      return <Badge key={name} variant={selected ? "default" : "outline"} className={`cursor-pointer ${selected ? "bg-primary text-primary-foreground" : ""}`}
                        onClick={() => { const u = [...rounds]; u[i] = { ...u[i], panelMembers: selected ? round.panelMembers.filter(p => p !== name) : [...round.panelMembers, name] }; setRounds(u); }}>{name}</Badge>;
                    })}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Step 6: Review & Submit */}
      {step === 5 && (
        <div className="space-y-4">
          {/* Validation Checklist */}
          <Card className={`shadow-card ${allPassed ? "border-accent/30" : "border-destructive/30"}`}>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Submission Checklist</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {checks.map(c => (
                  <div key={c.label} className="flex items-center gap-2 text-sm">
                    {c.pass ? <Check className="h-4 w-4 text-accent" /> : <AlertTriangle className="h-4 w-4 text-destructive" />}
                    <span className={c.pass ? "text-foreground" : "text-destructive"}>{c.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader><CardTitle>Review & Submit</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Role Basics</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div><span className="text-muted-foreground">Title:</span> <span className="font-medium">{basics.roleTitle || "—"}</span></div>
                  <div><span className="text-muted-foreground">Org:</span> <span className="font-medium">{basics.org || "—"}</span></div>
                  <div><span className="text-muted-foreground">Dept:</span> <span className="font-medium">{basics.department || "—"}</span></div>
                  <div><span className="text-muted-foreground">Location:</span> <span className="font-medium">{basics.location || "—"}</span></div>
                  <div><span className="text-muted-foreground">Budget:</span> <span className="font-medium">{basics.budgetMin || "—"}–{basics.budgetMax || "—"} {basics.budgetCurrency}</span></div>
                  <div><span className="text-muted-foreground">Priority:</span> <Badge variant={basics.priority === "high" ? "destructive" : "outline"}>{basics.priority}</Badge></div>
                  <div><span className="text-muted-foreground">Level:</span> <span className="font-medium">{basics.experienceLevel}</span></div>
                  <div><span className="text-muted-foreground">Target:</span> <span className="font-medium">{basics.targetJoinDate || "—"}</span></div>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">JD Sections: {jdSections.filter(s => s.content.length > 10).length}/{jdSections.length} completed</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Skills ({skills.filter(s => s.name).length})</p>
                <div className="flex flex-wrap gap-2">
                  {skills.filter(s => s.name).map(s => (
                    <Badge key={s.name} variant={s.mustHave ? "default" : "outline"} className={s.mustHave ? "bg-accent text-accent-foreground" : ""}>
                      {s.name} ({s.weight}/10) {s.mustHave && "★"}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Interview Rounds ({rounds.length})</p>
                <div className="space-y-2">
                  {rounds.map((r, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <Badge className="bg-primary text-primary-foreground">R{i + 1}</Badge>
                      <span className="font-medium">{r.name || `Round ${i + 1}`}</span>
                      <span className="text-muted-foreground">{r.duration}min • {r.mode} • {r.panelMembers.length} panelists</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm font-semibold text-foreground">Hiring Urgency</p>
                <Badge variant={basics.priority === "high" ? "destructive" : basics.priority === "medium" ? "outline" : "secondary"} className="mt-1">{basics.priority.toUpperCase()}</Badge>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => { toast.success("Draft saved"); navigate("/app/owner/requisitions"); }}><Save className="h-4 w-4 mr-2" /> Save as Draft</Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleSubmit} disabled={!allPassed}>
              <Send className="h-4 w-4 mr-2" /> Submit to HR Head for Approval
            </Button>
          </div>
        </div>
      )}

      {/* Navigation */}
      {step < 5 && (
        <div className="flex justify-between">
          <Button variant="outline" onClick={prev} disabled={step === 0}><ArrowLeft className="h-4 w-4 mr-2" /> Previous</Button>
          <Button onClick={next} className="bg-accent text-accent-foreground"><ArrowRight className="h-4 w-4 mr-2" /> Next</Button>
        </div>
      )}
    </div>
  );
}
