import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Eye, Save, History, GitCompare, Sparkles, Loader2, ClipboardPaste } from "lucide-react";
import { toast } from "sonner";
import { orgList, departmentList } from "@/data/ownerMockData";
import JDModeToggle, { type JDMode } from "@/components/owner/JDModeToggle";
import JDSectionEditor, { type JDSection } from "@/components/owner/JDSectionEditor";
import JDQualitySidebar from "@/components/owner/JDQualitySidebar";
import JDAssistantDrawer from "@/components/owner/JDAssistantDrawer";
import SkillSelector, { type SelectedSkill } from "@/components/owner/SkillSelector";

interface JDVersion {
  version: number;
  sections: JDSection[];
  createdAt: string;
}

const defaultSections: JDSection[] = [
  { key: "summary", title: "Role Summary", content: "" },
  { key: "responsibilities", title: "Responsibilities", content: "" },
  { key: "required_skills", title: "Required Skills", content: "" },
  { key: "nice_to_have", title: "Nice-to-Have Skills", content: "" },
  { key: "tech_stack", title: "Tools & Tech Stack", content: "" },
  { key: "soft_skills", title: "Soft Skills", content: "" },
  { key: "kpis", title: "KPIs / Success Metrics", content: "" },
  { key: "education", title: "Education & Certifications", content: "" },
];

const EDGE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/jd-assistant`;

export default function OwnerJDBuilder() {
  const [mode, setMode] = useState<JDMode>("ai");
  const [sections, setSections] = useState<JDSection[]>(defaultSections.map(s => ({ ...s })));
  const [regenerating, setRegenerating] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [versions, setVersions] = useState<JDVersion[]>([]);
  const [currentVersion, setCurrentVersion] = useState(0);
  const [selectedSkills, setSelectedSkills] = useState<SelectedSkill[]>([]);

  // AI context inputs
  const [roleTitle, setRoleTitle] = useState("Senior React Developer");
  const [org, setOrg] = useState("Technology");
  const [dept, setDept] = useState("Engineering");
  const [location, setLocation] = useState("Dubai");
  const [experienceLevel, setExperienceLevel] = useState("senior");
  const [employmentType, setEmploymentType] = useState("full_time");
  const [skillTags, setSkillTags] = useState("React, TypeScript, Node.js");
  const [budgetBand, setBudgetBand] = useState("25,000 - 35,000 AED");

  const context = {
    role_title: roleTitle,
    org,
    dept,
    location,
    experience_level: experienceLevel,
    employment_type: employmentType,
    skills: skillTags.split(",").map(s => s.trim()).filter(Boolean),
    budget_band: budgetBand,
    sections,
  };

  const generateJD = async () => {
    setGenerating(true);
    try {
      const resp = await fetch(EDGE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ action: "generate_jd", context }),
      });
      if (resp.status === 429) { toast.error("Rate limited. Try again shortly."); return; }
      if (resp.status === 402) { toast.error("AI credits exhausted."); return; }
      if (!resp.ok) throw new Error("Generation failed");
      const data = await resp.json();
      let result = data.result;
      if (typeof result === "string") {
        result = JSON.parse(result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim());
      }
      if (Array.isArray(result)) {
        setSections(result.map((s: any) => ({
          key: s.key || s.title?.toLowerCase().replace(/\s+/g, "_") || `section_${Date.now()}`,
          title: s.title,
          content: s.content || "",
          locked: false,
        })));
        toast.success("JD generated successfully!");
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate JD. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const regenerateSection = async (key: string) => {
    const section = sections.find(s => s.key === key);
    if (!section || section.locked) return;
    setRegenerating(key);
    try {
      const resp = await fetch(EDGE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ action: "regenerate_section", context, section_key: section.title }),
      });
      if (!resp.ok) throw new Error("Regeneration failed");
      const data = await resp.json();
      const newContent = data.result || "";
      setSections(prev => prev.map(s => s.key === key ? { ...s, content: newContent } : s));
      toast.success(`${section.title} regenerated!`);
    } catch {
      toast.error("Failed to regenerate section.");
    } finally {
      setRegenerating(null);
    }
  };

  const saveVersion = () => {
    const newVersion = versions.length + 1;
    setVersions([...versions, { version: newVersion, sections: sections.map(s => ({ ...s })), createdAt: new Date().toLocaleString() }]);
    setCurrentVersion(newVersion);
    toast.success(`Version ${newVersion} saved`);
  };

  const loadVersion = (v: JDVersion) => {
    setSections(v.sections.map(s => ({ ...s })));
    setCurrentVersion(v.version);
    toast.success(`Loaded version ${v.version}`);
  };

  const pasteJD = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setSections([{ key: "pasted", title: "Pasted JD", content: text }]);
        toast.success("JD pasted! You can split it into sections.");
      }
    } catch {
      toast.error("Unable to read clipboard.");
    }
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">JD Builder</h1>
          <p className="text-muted-foreground">
            {currentVersion > 0 ? `Version ${currentVersion} — ` : ""}
            {mode === "ai" ? "AI-Assisted" : "Manual"} Mode
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <JDModeToggle mode={mode} onChange={setMode} />

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <History className="h-4 w-4 mr-2" /> Versions ({versions.length})
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>JD Version History</DialogTitle></DialogHeader>
              <div className="space-y-2">
                {versions.length === 0 && <p className="text-sm text-muted-foreground">No versions saved yet.</p>}
                {versions.map(v => (
                  <div key={v.version} className={`flex items-center justify-between p-3 rounded-lg ${v.version === currentVersion ? "bg-accent/10 border border-accent/30" : "bg-muted/50"}`}>
                    <div>
                      <p className="text-sm font-medium text-foreground">Version {v.version}</p>
                      <p className="text-xs text-muted-foreground">{v.createdAt}</p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => loadVersion(v)} disabled={v.version === currentVersion}>Load</Button>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm"><Eye className="h-4 w-4 mr-2" /> Preview</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader><DialogTitle>JD Preview</DialogTitle></DialogHeader>
              <div className="space-y-4">
                {sections.filter(s => s.content).map(s => (
                  <div key={s.key}>
                    <h3 className="font-semibold text-foreground">{s.title}</h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-line mt-1">{s.content}</p>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" size="sm" onClick={saveVersion}>
            <GitCompare className="h-4 w-4 mr-2" /> Save Version
          </Button>
          <Button size="sm" className="bg-accent text-accent-foreground" onClick={() => toast.success("JD saved!")}>
            <Save className="h-4 w-4 mr-2" /> Save
          </Button>
        </div>
      </div>

      {/* AI Context Inputs (AI mode) */}
      {mode === "ai" && (
        <div className="bg-muted/40 rounded-lg p-4 border space-y-4">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" /> Role Context for AI Generation
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <Label className="text-xs">Role Title</Label>
              <Input value={roleTitle} onChange={e => setRoleTitle(e.target.value)} placeholder="e.g. Senior React Developer" />
            </div>
            <div>
              <Label className="text-xs">Organization</Label>
              <Select value={org} onValueChange={setOrg}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{orgList.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Department</Label>
              <Select value={dept} onValueChange={setDept}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{departmentList.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Location</Label>
              <Input value={location} onChange={e => setLocation(e.target.value)} placeholder="Dubai" />
            </div>
            <div>
              <Label className="text-xs">Experience Level</Label>
              <Select value={experienceLevel} onValueChange={setExperienceLevel}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["junior", "mid", "senior", "lead", "principal"].map(l => <SelectItem key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Employment Type</Label>
              <Select value={employmentType} onValueChange={setEmploymentType}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[{ v: "full_time", l: "Full Time" }, { v: "part_time", l: "Part Time" }, { v: "contract", l: "Contract" }].map(t => <SelectItem key={t.v} value={t.v}>{t.l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Skills (comma separated)</Label>
              <Input value={skillTags} onChange={e => setSkillTags(e.target.value)} placeholder="React, TypeScript" />
            </div>
            <div>
              <Label className="text-xs">Budget Band</Label>
              <Input value={budgetBand} onChange={e => setBudgetBand(e.target.value)} placeholder="25k–35k AED" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={generateJD} disabled={generating || !roleTitle.trim()} className="bg-accent text-accent-foreground">
              {generating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              {generating ? "Generating..." : "Generate JD"}
            </Button>
          </div>
        </div>
      )}

      {/* Manual mode paste button */}
      {mode === "manual" && (
        <div className="bg-muted/40 rounded-lg p-4 border">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={pasteJD}>
              <ClipboardPaste className="h-4 w-4 mr-2" /> Paste JD from Clipboard
            </Button>
            <span className="text-sm text-muted-foreground">Or write sections manually below</span>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {sections.map((section, i) => (
            <JDSectionEditor
              key={section.key}
              section={section}
              index={i}
              regenerating={regenerating === section.key}
              onContentChange={(content) => {
                setSections(prev => prev.map((s, idx) => idx === i ? { ...s, content } : s));
              }}
              onRemove={() => setSections(prev => prev.filter((_, idx) => idx !== i))}
              onRegenerate={() => regenerateSection(section.key)}
              onToggleLock={() => {
                setSections(prev => prev.map((s, idx) => idx === i ? { ...s, locked: !s.locked } : s));
              }}
              showAIButtons={mode === "ai"}
            />
          ))}
          <Button variant="outline" onClick={() => setSections([...sections, { key: `custom_${Date.now()}`, title: "New Section", content: "" }])}>
            <Plus className="h-4 w-4 mr-1" /> Add Section
          </Button>

          {/* Role-based Skill Selector */}
          <SkillSelector
            roleTitle={roleTitle}
            skills={selectedSkills}
            onSkillsChange={setSelectedSkills}
          />
        </div>

        <JDQualitySidebar sections={sections} />
      </div>

      {/* JD Assistant FAB */}
      <JDAssistantDrawer
        sections={sections}
        context={context}
        onUpdateSections={setSections}
      />
    </div>
  );
}
