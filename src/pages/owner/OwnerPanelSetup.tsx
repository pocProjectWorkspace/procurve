import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Save, Users, Clock, Video, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

interface Round {
  name: string;
  panelMembers: string[];
  competencies: string[];
  duration: number;
  mode: string;
  scorecardTemplate: string;
}

const availablePanel = ["John Smith", "Sarah Ahmed", "Mike Chen", "Lisa Park", "Ali Hassan", "Fatima Al-Rashid", "David Kim", "Priya Sharma"];
const availableSkills = ["React", "TypeScript", "System Design", "Node.js", "Leadership", "Communication", "Problem Solving", "Culture Fit"];

const modeIcons: Record<string, typeof Video> = { video: Video, onsite: MapPin, phone: Phone };

export default function OwnerPanelSetup() {
  const [rounds, setRounds] = useState<Round[]>([
    { name: "Technical Screening", panelMembers: ["John Smith", "Mike Chen"], competencies: ["React", "TypeScript"], duration: 45, mode: "video", scorecardTemplate: "Technical" },
    { name: "System Design", panelMembers: ["Sarah Ahmed"], competencies: ["System Design", "Problem Solving"], duration: 60, mode: "video", scorecardTemplate: "Technical" },
    { name: "Manager Round", panelMembers: ["Lisa Park"], competencies: ["Leadership", "Communication", "Culture Fit"], duration: 45, mode: "onsite", scorecardTemplate: "Manager" },
    { name: "HR Round", panelMembers: ["Ali Hassan"], competencies: ["Culture Fit", "Communication"], duration: 30, mode: "video", scorecardTemplate: "HR" },
  ]);

  return (
    <div className="space-y-6 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Panel & Rounds Setup</h1>
          <p className="text-muted-foreground">Define interview rounds and assign panel members</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setRounds([...rounds, { name: "", panelMembers: [], competencies: [], duration: 60, mode: "video", scorecardTemplate: "General" }])}>
            <Plus className="h-4 w-4 mr-1" /> Add Round
          </Button>
          <Button className="bg-accent text-accent-foreground" onClick={() => toast.success("Panel setup saved!")}>
            <Save className="h-4 w-4 mr-2" /> Save
          </Button>
        </div>
      </div>

      {/* Timeline Preview */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <p className="text-sm font-semibold text-foreground mb-3">Interview Pipeline</p>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {rounds.map((r, i) => {
              const ModeIcon = modeIcons[r.mode] || Video;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex flex-col items-center min-w-[100px]">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold">{i + 1}</div>
                    <p className="text-xs font-medium text-foreground mt-1 text-center">{r.name || `Round ${i + 1}`}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{r.duration}m</span>
                      <ModeIcon className="h-3 w-3 text-muted-foreground ml-1" />
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{r.panelMembers.length}</span>
                    </div>
                  </div>
                  {i < rounds.length - 1 && <div className="w-12 h-0.5 bg-border shrink-0" />}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Round Cards */}
      <div className="space-y-4">
        {rounds.map((round, i) => (
          <Card key={i} className="shadow-card">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge className="bg-primary text-primary-foreground">Round {i + 1}</Badge>
                  <Input
                    value={round.name}
                    onChange={e => { const u = [...rounds]; u[i] = { ...u[i], name: e.target.value }; setRounds(u); }}
                    className="max-w-[250px] font-medium"
                    placeholder="Round name"
                  />
                </div>
                {rounds.length > 1 && (
                  <Button size="sm" variant="ghost" onClick={() => setRounds(rounds.filter((_, idx) => idx !== i))}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs">Duration (minutes)</Label>
                  <Input type="number" value={round.duration} onChange={e => { const u = [...rounds]; u[i] = { ...u[i], duration: parseInt(e.target.value) || 60 }; setRounds(u); }} />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Mode</Label>
                  <Select value={round.mode} onValueChange={v => { const u = [...rounds]; u[i] = { ...u[i], mode: v }; setRounds(u); }}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video Call</SelectItem>
                      <SelectItem value="onsite">Onsite</SelectItem>
                      <SelectItem value="phone">Phone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Scorecard Template</Label>
                  <Select value={round.scorecardTemplate} onValueChange={v => { const u = [...rounds]; u[i] = { ...u[i], scorecardTemplate: v }; setRounds(u); }}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Technical">Technical</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="HR">HR</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Panel Members</Label>
                <div className="flex flex-wrap gap-2">
                  {availablePanel.map(name => {
                    const selected = round.panelMembers.includes(name);
                    return (
                      <Badge
                        key={name}
                        variant={selected ? "default" : "outline"}
                        className={`cursor-pointer ${selected ? "bg-primary text-primary-foreground" : ""}`}
                        onClick={() => {
                          const u = [...rounds];
                          u[i] = { ...u[i], panelMembers: selected ? round.panelMembers.filter(p => p !== name) : [...round.panelMembers, name] };
                          setRounds(u);
                        }}
                      >
                        {name}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Competency Focus</Label>
                <div className="flex flex-wrap gap-2">
                  {availableSkills.map(skill => {
                    const selected = round.competencies.includes(skill);
                    return (
                      <Badge
                        key={skill}
                        variant={selected ? "default" : "outline"}
                        className={`cursor-pointer ${selected ? "bg-accent text-accent-foreground" : ""}`}
                        onClick={() => {
                          const u = [...rounds];
                          u[i] = { ...u[i], competencies: selected ? round.competencies.filter(c => c !== skill) : [...round.competencies, skill] };
                          setRounds(u);
                        }}
                      >
                        {skill}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
