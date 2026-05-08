import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Save, BarChart3 } from "lucide-react";
import { toast } from "sonner";

interface Skill {
  name: string;
  weight: number;
  mustHave: boolean;
  minYears: number;
  notes: string;
  category: string;
}

const categories = ["Core Tech", "Domain", "Soft Skills"];

const initialSkills: Skill[] = [
  { name: "React", weight: 9, mustHave: true, minYears: 4, notes: "Core framework", category: "Core Tech" },
  { name: "TypeScript", weight: 8, mustHave: true, minYears: 3, notes: "", category: "Core Tech" },
  { name: "Node.js", weight: 6, mustHave: false, minYears: 2, notes: "Backend API experience", category: "Core Tech" },
  { name: "PostgreSQL", weight: 5, mustHave: false, minYears: 1, notes: "", category: "Core Tech" },
  { name: "System Design", weight: 7, mustHave: true, minYears: 3, notes: "", category: "Domain" },
  { name: "Docker", weight: 4, mustHave: false, minYears: 1, notes: "", category: "Domain" },
  { name: "AWS", weight: 5, mustHave: false, minYears: 1, notes: "Any cloud platform", category: "Domain" },
  { name: "Communication", weight: 6, mustHave: false, minYears: 0, notes: "", category: "Soft Skills" },
  { name: "Leadership", weight: 5, mustHave: false, minYears: 0, notes: "", category: "Soft Skills" },
];

export default function OwnerSkillWeights() {
  const [skills, setSkills] = useState(initialSkills);

  const totalWeight = skills.reduce((sum, s) => sum + s.weight, 0);
  const mustHaves = skills.filter(s => s.mustHave);
  const coverage = Math.min(100, Math.round((skills.filter(s => s.name).length / 10) * 100));
  const missingWeights = skills.filter(s => s.name && s.weight === 0);

  return (
    <div className="space-y-6 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Skill Weighting</h1>
          <p className="text-muted-foreground">Configure skill weights and must-have requirements for scoring</p>
        </div>
        <Button className="bg-accent text-accent-foreground" onClick={() => toast.success("Weights saved!")}>
          <Save className="h-4 w-4 mr-2" /> Save Weights
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          {categories.map(cat => {
            const catSkills = skills.filter(s => s.category === cat);
            return (
              <div key={cat}>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="text-sm">{cat}</Badge>
                  <span className="text-xs text-muted-foreground">{catSkills.length} skills</span>
                </div>
                <div className="space-y-3">
                  {catSkills.map((skill) => {
                    const i = skills.indexOf(skill);
                    return (
                      <Card key={i} className="shadow-card">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4 mb-3">
                            <Input className="flex-1 font-medium" value={skill.name} onChange={e => { const u = [...skills]; u[i] = { ...u[i], name: e.target.value }; setSkills(u); }} placeholder="Skill name" />
                            <Select value={skill.category} onValueChange={v => { const u = [...skills]; u[i] = { ...u[i], category: v }; setSkills(u); }}>
                              <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
                              <SelectContent>{categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                            </Select>
                            <div className="flex items-center gap-2">
                              <Switch checked={skill.mustHave} onCheckedChange={v => { const u = [...skills]; u[i] = { ...u[i], mustHave: v }; setSkills(u); }} />
                              <Label className="text-sm whitespace-nowrap">{skill.mustHave ? "Must-have ★" : "Nice-to-have"}</Label>
                            </div>
                            <Button size="sm" variant="ghost" onClick={() => setSkills(skills.filter((_, idx) => idx !== i))}><Trash2 className="h-4 w-4" /></Button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label className="text-xs text-muted-foreground">Weight: <span className="font-bold text-foreground">{skill.weight}/10</span></Label>
                              <Slider value={[skill.weight]} onValueChange={([v]) => { const u = [...skills]; u[i] = { ...u[i], weight: v }; setSkills(u); }} min={1} max={10} step={1} />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs text-muted-foreground">Min Years Experience</Label>
                              <Input type="number" min={0} value={skill.minYears} onChange={e => { const u = [...skills]; u[i] = { ...u[i], minYears: parseInt(e.target.value) || 0 }; setSkills(u); }} />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs text-muted-foreground">Notes</Label>
                              <Input value={skill.notes} onChange={e => { const u = [...skills]; u[i] = { ...u[i], notes: e.target.value }; setSkills(u); }} placeholder="Optional" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <Button variant="outline" onClick={() => setSkills([...skills, { name: "", weight: 5, mustHave: false, minYears: 0, notes: "", category: "Core Tech" }])}>
            <Plus className="h-4 w-4 mr-1" /> Add Skill
          </Button>
        </div>

        <div className="space-y-4">
          <Card className="shadow-card">
            <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Score Preview</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">{totalWeight}</p>
                <p className="text-xs text-muted-foreground">Total Weight Points</p>
              </div>
              <div className="text-sm space-y-1">
                <p className="text-muted-foreground">Must-haves: <span className="font-medium text-foreground">{mustHaves.length}</span></p>
                <p className="text-muted-foreground">Nice-to-haves: <span className="font-medium text-foreground">{skills.length - mustHaves.length}</span></p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-2"><CardTitle className="text-sm">Weight Coverage</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <Progress value={coverage} className="h-2" />
              <p className="text-xs text-muted-foreground">{skills.filter(s => s.name).length} of 10 recommended skills defined</p>
              {missingWeights.length > 0 && (
                <p className="text-xs text-destructive">⚠ {missingWeights.length} skills have zero weight</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-card bg-muted/50">
            <CardContent className="p-4">
              <p className="text-sm font-semibold text-foreground mb-2">Scoring Logic</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Must-have missing → score auto-capped at 60%</li>
                <li>• Weight determines % contribution to total</li>
                <li>• Min years checked during AI screening</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
