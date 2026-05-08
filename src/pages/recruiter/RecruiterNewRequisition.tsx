import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Send, Save, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const departments = ["Engineering", "Product", "Sales", "Marketing", "Finance", "Human Resources", "Operations"];
const locations = ["Dubai, UAE", "Abu Dhabi, UAE", "Remote", "Hybrid — Dubai"];
const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const priorities = ["High", "Medium", "Low"];
const experienceLevels = ["Junior (0–2 yrs)", "Mid (3–5 yrs)", "Senior (5–8 yrs)", "Lead (8+ yrs)", "Executive"];

export default function RecruiterNewRequisition() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    roleTitle: "",
    department: "",
    location: "",
    employmentType: "Full-time",
    experienceRange: "",
    salaryBandMin: "",
    salaryBandMax: "",
    priority: "Medium",
    notes: "",
  });

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (!form.roleTitle || !form.department) {
      toast.error("Role Title and Department are required");
      return;
    }
    setSubmitted(true);
    toast.success("Requisition request sent to Requirement Owner");
  };

  const handleSaveDraft = () => {
    toast.success("Draft saved successfully");
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
          <CheckCircle2 className="h-8 w-8 text-accent" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">Requisition Request Submitted</h2>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Your hiring need request for <strong>{form.roleTitle}</strong> has been sent to the Requirement Owner for review and approval.
        </p>
        <Badge className="bg-amber-500/10 text-amber-600 text-xs">Status: Sent for approval</Badge>
        <Button variant="outline" onClick={() => navigate("/app/recruiter/requisitions")} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Requisitions
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/app/recruiter/requisitions")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold text-foreground">New Requisition Request</h1>
          <p className="text-sm text-muted-foreground">Submit a hiring need to the Requirement Owner</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card p-6 space-y-5">
        {/* Role Title */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">Role Title *</Label>
          <Input placeholder="e.g. Senior Backend Engineer" value={form.roleTitle} onChange={e => update("roleTitle", e.target.value)} />
        </div>

        {/* Department + Location */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Department *</Label>
            <Select value={form.department} onValueChange={v => update("department", v)}>
              <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
              <SelectContent>
                {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Location</Label>
            <Select value={form.location} onValueChange={v => update("location", v)}>
              <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
              <SelectContent>
                {locations.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Employment Type + Experience */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Employment Type</Label>
            <Select value={form.employmentType} onValueChange={v => update("employmentType", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {employmentTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Experience Range</Label>
            <Select value={form.experienceRange} onValueChange={v => update("experienceRange", v)}>
              <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
              <SelectContent>
                {experienceLevels.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Salary Band */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">Salary Band (AED, optional)</Label>
          <div className="grid grid-cols-2 gap-4">
            <Input placeholder="Min e.g. 15000" value={form.salaryBandMin} onChange={e => update("salaryBandMin", e.target.value)} />
            <Input placeholder="Max e.g. 25000" value={form.salaryBandMax} onChange={e => update("salaryBandMax", e.target.value)} />
          </div>
        </div>

        {/* Priority */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">Priority</Label>
          <Select value={form.priority} onValueChange={v => update("priority", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {priorities.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">Notes for Requirement Owner</Label>
          <Textarea placeholder="Any context, urgency, or special requirements..." rows={4} value={form.notes} onChange={e => update("notes", e.target.value)} />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Button className="bg-accent text-accent-foreground hover:brightness-110 gap-2" onClick={handleSubmit}>
          <Send className="h-4 w-4" /> Submit to Requirement Owner
        </Button>
        <Button variant="outline" className="gap-2" onClick={handleSaveDraft}>
          <Save className="h-4 w-4" /> Save Draft
        </Button>
        <Button variant="ghost" onClick={() => navigate("/app/recruiter/requisitions")}>Cancel</Button>
      </div>
    </motion.div>
  );
}
