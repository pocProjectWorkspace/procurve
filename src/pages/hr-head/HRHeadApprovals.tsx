import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2, XCircle, CornerDownLeft, Sparkles, ArrowRight
} from "lucide-react";
import { hrRequisitions, feasibilityData, type HRRequisition } from "@/data/hrHeadMockData";

const statusBadge: Record<string, string> = {
  pending_approval: "bg-amber-500/10 text-amber-600",
  approved: "bg-accent/10 text-accent",
  sent_back: "bg-destructive/10 text-destructive",
};

const priorityColor: Record<string, string> = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  low: "bg-muted text-muted-foreground border-border",
};

export default function HRHeadApprovals() {
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<HRRequisition | null>(null);
  const [decision, setDecision] = useState<string>("");
  const [budgetRange, setBudgetRange] = useState<number[]>([0, 50000]);
  const [notes, setNotes] = useState("");

  const filtered = filter === "all" ? hrRequisitions : hrRequisitions.filter(r => r.status === filter);

  const openDrawer = (req: HRRequisition) => {
    setSelected(req);
    setDecision("");
    setBudgetRange([req.budgetMin, req.budgetMax]);
    setNotes("");
  };

  const feasibility = selected ? feasibilityData.find(f => f.reqId === selected.id) : null;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Requisition Approvals</h1>
          <p className="text-sm text-muted-foreground">Review, approve, or send back requisitions</p>
        </div>
        <div className="flex gap-2">
          {["all", "pending_approval", "approved", "sent_back"].map(s => (
            <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="text-xs capitalize h-8">
              {s === "all" ? "All" : s.replace("_", " ")}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Req ID</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Role</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Dept</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Budget (AED)</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Priority</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Requested By</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Age</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(req => {
              const age = Math.floor((new Date("2026-02-18").getTime() - new Date(req.createdAt).getTime()) / 86400000);
              return (
                <tr key={req.id} className="border-b border-border hover:bg-muted/20 transition-colors cursor-pointer" onClick={() => openDrawer(req)}>
                  <td className="px-4 py-3 text-xs font-medium text-foreground">{req.id}</td>
                  <td className="px-4 py-3 text-xs text-foreground">{req.title}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{req.department}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{req.budgetMin.toLocaleString()} – {req.budgetMax.toLocaleString()}</td>
                  <td className="px-4 py-3"><Badge className={`text-[10px] ${priorityColor[req.priority]}`}>{req.priority}</Badge></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{req.requestedBy}</td>
                  <td className="px-4 py-3"><Badge className={`text-[10px] ${statusBadge[req.status]}`}>{req.status.replace("_", " ")}</Badge></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{age}d</td>
                  <td className="px-4 py-3"><ArrowRight className="h-3 w-3 text-muted-foreground" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Approval Drawer */}
      <Sheet open={!!selected} onOpenChange={() => setSelected(null)}>
        <SheetContent className="w-[520px] sm:max-w-[520px] overflow-y-auto">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="text-lg">{selected.title}</SheetTitle>
                <p className="text-xs text-muted-foreground">{selected.id} · {selected.department} · {selected.headcount} headcount</p>
              </SheetHeader>

              <div className="mt-6 space-y-5">
                {/* JD Summary */}
                <div>
                  <Label className="text-xs text-muted-foreground">JD Summary</Label>
                  <p className="text-sm text-foreground mt-1">{selected.jdSummary}</p>
                </div>

                {/* Skills */}
                <div>
                  <Label className="text-xs text-muted-foreground">Must-Have Skills (Weighted)</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selected.skills.map(s => (
                      <Badge key={s.name} variant={s.mustHave ? "default" : "secondary"} className="text-[10px]">
                        {s.name} ({s.weight}) {s.mustHave && "★"}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Feasibility Snapshot */}
                {feasibility && (
                  <div className="rounded-lg border border-border p-3 space-y-2">
                    <p className="text-xs font-semibold text-foreground">Feasibility Snapshot</p>
                    <div className="grid grid-cols-2 gap-3 text-[10px]">
                      <div>
                        <span className="text-muted-foreground">Skills Fit</span>
                        <Progress value={feasibility.skillsFitScore} className="h-1.5 mt-1" />
                        <span className="font-medium">{feasibility.skillsFitScore}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Exp/Comp Fit</span>
                        <Progress value={feasibility.expCompFitScore} className="h-1.5 mt-1" />
                        <span className="font-medium">{feasibility.expCompFitScore}%</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground italic">{feasibility.aiRecommendation}</p>
                  </div>
                )}

                {/* Market Snapshot */}
                {feasibility && (
                  <div className="rounded-lg border border-border p-3 text-[10px] space-y-1">
                    <p className="text-xs font-semibold text-foreground">Market Snapshot</p>
                    <div className="flex justify-between"><span className="text-muted-foreground">Market Median</span><span className="font-medium">AED {feasibility.marketMedianSalary.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Location Impact</span><span className="font-medium">{feasibility.locationImpact}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Difficulty</span><span className="font-medium capitalize">{feasibility.difficultyToHire}</span></div>
                  </div>
                )}

                <hr className="border-border" />

                {/* Approval Form */}
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-foreground">Approval Decision</p>

                  <div>
                    <Label className="text-xs">Decision</Label>
                    <Select value={decision} onValueChange={setDecision}>
                      <SelectTrigger className="h-9"><SelectValue placeholder="Select decision" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="approve">Approve</SelectItem>
                        <SelectItem value="send_back">Send Back</SelectItem>
                        <SelectItem value="reject">Reject</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Approved Headcount</Label>
                      <Input type="number" defaultValue={selected.headcount} className="h-9" />
                    </div>
                    <div>
                      <Label className="text-xs">Priority</Label>
                      <Select defaultValue={selected.priority}>
                        <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs">Approved Budget Range (AED {budgetRange[0].toLocaleString()} – {budgetRange[1].toLocaleString()})</Label>
                    <Slider min={5000} max={60000} step={1000} value={budgetRange} onValueChange={setBudgetRange} className="mt-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Target Join Date</Label>
                      <Input type="date" defaultValue={selected.requestedJoinDate} className="h-9" />
                    </div>
                    <div>
                      <Label className="text-xs">Hiring Type</Label>
                      <Select defaultValue={selected.hiringType}>
                        <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="replacement">Replacement</SelectItem>
                          <SelectItem value="new_headcount">New Headcount</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Location Policy</Label>
                      <Select defaultValue={selected.locationPolicy}>
                        <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="onsite">Onsite</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                          <SelectItem value="remote">Remote</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-xs">Rounds Approved</Label>
                      <Input type="number" defaultValue={selected.roundsRequested} className="h-9" />
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs">Notes / Conditions {(decision === "send_back" || decision === "reject") && <span className="text-destructive">*</span>}</Label>
                    <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add conditions, comments, or instructions..." className="min-h-[80px]" />
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox id="notify" defaultChecked />
                    <Label htmlFor="notify" className="text-xs">Notify recruiter & requirement owner</Label>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">
                      Submit Decision
                    </Button>
                    <Button variant="outline" className="text-xs" onClick={() => setSelected(null)}>
                      Cancel
                    </Button>
                  </div>

                  <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3 mr-1 text-accent" /> AI Draft Approval Notes
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </motion.div>
  );
}
