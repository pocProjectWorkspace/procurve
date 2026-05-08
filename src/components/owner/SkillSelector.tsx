import { useState, useRef, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { X, Plus, Sparkles, Zap, Heart, Search } from "lucide-react";
import { toast } from "sonner";
import { findRoleSkills, getAllSkillNames, type RoleSkill } from "@/data/roleSkillLibrary";

export interface SelectedSkill {
  skill_name: string;
  weight: number;
  proficiency: "Beginner" | "Intermediate" | "Advanced";
  must_have: boolean;
  source: "library" | "custom";
}

interface SkillSelectorProps {
  roleTitle: string;
  skills: SelectedSkill[];
  onSkillsChange: (skills: SelectedSkill[]) => void;
}

const proficiencyColors: Record<string, string> = {
  Beginner: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  Intermediate: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Advanced: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
};

export default function SkillSelector({ roleTitle, skills, onSkillsChange }: SkillSelectorProps) {
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [roleChangePrompt, setRoleChangePrompt] = useState<{ oldRole: string; newRole: string } | null>(null);
  const [prevRole, setPrevRole] = useState(roleTitle);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allSuggestions = getAllSkillNames();
  const roleSkills = findRoleSkills(roleTitle);

  // Detect role title change
  useEffect(() => {
    if (roleTitle !== prevRole && prevRole && skills.length > 0) {
      setRoleChangePrompt({ oldRole: prevRole, newRole: roleTitle });
    } else if (roleTitle !== prevRole) {
      setPrevRole(roleTitle);
    }
  }, [roleTitle]);

  const handleRoleChangeAction = (action: "replace" | "keep" | "merge") => {
    setPrevRole(roleTitle);
    if (action === "replace") {
      const newSkills = roleSkills.slice(0, 10).map((s, i) => ({
        skill_name: s.skill_name,
        weight: s.default_weight,
        proficiency: s.default_proficiency,
        must_have: i < 3,
        source: "library" as const,
      }));
      onSkillsChange(newSkills);
      toast.success("Skills replaced for " + roleTitle);
    } else if (action === "merge") {
      const existing = new Set(skills.map(s => s.skill_name.toLowerCase()));
      const toAdd = roleSkills.filter(s => !existing.has(s.skill_name.toLowerCase())).slice(0, 10);
      const merged = [
        ...skills,
        ...toAdd.map(s => ({
          skill_name: s.skill_name,
          weight: s.default_weight,
          proficiency: s.default_proficiency,
          must_have: false,
          source: "library" as const,
        })),
      ];
      onSkillsChange(merged);
      toast.success(`${toAdd.length} new skills merged`);
    }
    setRoleChangePrompt(null);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const addedNames = new Set(skills.map(s => s.skill_name.toLowerCase()));

  const filteredSuggestions = search.trim()
    ? allSuggestions.filter(s =>
        s.toLowerCase().includes(search.toLowerCase()) && !addedNames.has(s.toLowerCase())
      )
    : roleSkills
        .map(s => s.skill_name)
        .filter(s => !addedNames.has(s.toLowerCase()));

  const addSkill = (name: string, fromLibrary = true) => {
    if (addedNames.has(name.toLowerCase())) {
      toast.error("Skill already added");
      return;
    }
    const libSkill = roleSkills.find(s => s.skill_name.toLowerCase() === name.toLowerCase());
    const newSkill: SelectedSkill = {
      skill_name: name,
      weight: libSkill?.default_weight ?? 7,
      proficiency: libSkill?.default_proficiency ?? "Intermediate",
      must_have: skills.length < 3,
      source: fromLibrary && libSkill ? "library" : "custom",
    };
    onSkillsChange([...skills, newSkill]);
    setSearch("");
  };

  const removeSkill = (name: string) => {
    onSkillsChange(skills.filter(s => s.skill_name !== name));
  };

  const updateSkill = (name: string, updates: Partial<SelectedSkill>) => {
    onSkillsChange(skills.map(s => s.skill_name === name ? { ...s, ...updates } : s));
  };

  const addBulk = (category: "top10" | "tech" | "soft") => {
    let toAdd: RoleSkill[] = [];
    if (category === "top10") toAdd = roleSkills.slice(0, 10);
    else if (category === "tech") toAdd = roleSkills.filter(s => s.category === "tech");
    else toAdd = roleSkills.filter(s => s.category === "soft");

    const newSkills = toAdd
      .filter(s => !addedNames.has(s.skill_name.toLowerCase()))
      .map((s, i) => ({
        skill_name: s.skill_name,
        weight: s.default_weight,
        proficiency: s.default_proficiency,
        must_have: i < 3 && category === "top10",
        source: "library" as const,
      }));

    if (newSkills.length === 0) {
      toast.info("All skills from this category already added");
      return;
    }
    onSkillsChange([...skills, ...newSkills]);
    toast.success(`${newSkills.length} skills added`);
  };

  const addCustom = () => {
    const name = customInput.trim();
    if (!name) return;
    if (addedNames.has(name.toLowerCase())) {
      toast.error("Skill already added");
      return;
    }
    addSkill(name, false);
    setCustomInput("");
  };

  return (
    <>
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              Required Skills
              {skills.length > 0 && (
                <Badge variant="secondary" className="text-xs">{skills.length} selected</Badge>
              )}
            </CardTitle>
          </div>
          {/* Quick presets */}
          <div className="flex items-center gap-2 flex-wrap mt-2">
            <span className="text-xs text-muted-foreground">Suggested for: <strong>{roleTitle || "—"}</strong></span>
            <Button size="sm" variant="outline" className="h-6 text-xs gap-1" onClick={() => addBulk("top10")}>
              <Zap className="h-3 w-3" /> Add Top 10
            </Button>
            <Button size="sm" variant="outline" className="h-6 text-xs gap-1" onClick={() => addBulk("tech")}>
              Add Core Tech
            </Button>
            <Button size="sm" variant="outline" className="h-6 text-xs gap-1" onClick={() => addBulk("soft")}>
              <Heart className="h-3 w-3" /> Add Soft Skills
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search autocomplete */}
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                ref={inputRef}
                value={search}
                onChange={e => { setSearch(e.target.value); setShowDropdown(true); }}
                onFocus={() => setShowDropdown(true)}
                placeholder="Search skills (e.g., React, Node.js, Communication)"
                className="pl-9 h-9 text-sm"
              />
            </div>
            {showDropdown && filteredSuggestions.length > 0 && (
              <div
                ref={dropdownRef}
                className="absolute z-50 top-full mt-1 w-full bg-popover border border-border rounded-md shadow-lg max-h-48 overflow-y-auto"
              >
                {filteredSuggestions.map(name => {
                  const lib = roleSkills.find(s => s.skill_name === name);
                  return (
                    <button
                      key={name}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-muted/50 flex items-center justify-between transition-colors"
                      onClick={() => { addSkill(name); setShowDropdown(false); }}
                    >
                      <span className="text-foreground">{name}</span>
                      {lib && (
                        <span className="text-xs text-muted-foreground">
                          {lib.category} · w{lib.default_weight}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Selected skills chips */}
          {skills.length > 0 && (
            <div className="space-y-2">
              {skills.map(skill => (
                <div
                  key={skill.skill_name}
                  className="flex items-center gap-2 p-2.5 rounded-lg border border-border/50 bg-muted/30 flex-wrap"
                >
                  {/* Name + must-have */}
                  <div className="flex items-center gap-2 min-w-[140px]">
                    <span className="text-sm font-medium text-foreground">{skill.skill_name}</span>
                    {skill.source === "custom" && (
                      <Badge variant="outline" className="text-[9px] h-4">custom</Badge>
                    )}
                  </div>

                  {/* Weight slider */}
                  <div className="flex items-center gap-1.5 min-w-[120px]">
                    <span className="text-[10px] text-muted-foreground w-7">W:{skill.weight}</span>
                    <Slider
                      value={[skill.weight]}
                      min={1}
                      max={10}
                      step={1}
                      onValueChange={([v]) => updateSkill(skill.skill_name, { weight: v })}
                      className="w-20"
                    />
                  </div>

                  {/* Proficiency */}
                  <Select
                    value={skill.proficiency}
                    onValueChange={v => updateSkill(skill.skill_name, { proficiency: v as any })}
                  >
                    <SelectTrigger className="h-7 w-[110px] text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Must-have toggle */}
                  <div className="flex items-center gap-1">
                    <Switch
                      checked={skill.must_have}
                      onCheckedChange={v => updateSkill(skill.skill_name, { must_have: v })}
                      className="scale-75"
                    />
                    <span className="text-[10px] text-muted-foreground">Must</span>
                  </div>

                  {/* Remove */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 ml-auto"
                    onClick={() => removeSkill(skill.skill_name)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {skills.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4">
              No skills selected. Use the search above or quick preset buttons to add skills.
            </p>
          )}

          {/* Custom skill input */}
          <div className="flex gap-2">
            <Input
              value={customInput}
              onChange={e => setCustomInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addCustom()}
              placeholder="Add custom skill…"
              className="h-8 text-sm flex-1"
            />
            <Button size="sm" variant="outline" className="h-8" onClick={addCustom} disabled={!customInput.trim()}>
              <Plus className="h-3 w-3 mr-1" /> Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Role change prompt dialog */}
      <Dialog open={!!roleChangePrompt} onOpenChange={() => { setRoleChangePrompt(null); setPrevRole(roleTitle); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Role Changed</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Role changed to <strong>{roleChangePrompt?.newRole}</strong>. Update suggested skills?
          </p>
          <DialogFooter className="flex gap-2 sm:gap-2">
            <Button variant="outline" size="sm" onClick={() => handleRoleChangeAction("keep")}>Keep</Button>
            <Button variant="outline" size="sm" onClick={() => handleRoleChangeAction("merge")}>Merge</Button>
            <Button size="sm" className="bg-accent text-accent-foreground" onClick={() => handleRoleChangeAction("replace")}>Replace</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
