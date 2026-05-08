import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Save } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function CandidateProfile() {
  const { profile } = useAuth();
  const [form, setForm] = useState({
    name: profile?.name || "Demo Candidate",
    email: profile?.email || "candidate@demo.com",
    phone: "+971501234567",
    location: "Dubai, UAE",
    experience: "6 years in Frontend Development with React, TypeScript, and Node.js. Led teams of 5-8 developers.",
    education: "B.Tech in Computer Science, IIT Delhi (2020)",
    skills: "React, TypeScript, Node.js, GraphQL, AWS, Docker",
    noticePeriod: "30 days",
    salaryExpectation: "$120K - $140K",
  });

  function handleChange(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">My Profile</h1>
        <button className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-teal hover:brightness-110 transition">
          <Save className="h-4 w-4" /> Save Changes
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card p-6 space-y-5">
        <h3 className="text-sm font-semibold text-foreground">Personal Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input value={form.name} onChange={e => handleChange("name", e.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input value={form.email} readOnly
                className="h-10 w-full rounded-lg border border-input bg-muted pl-10 pr-4 text-sm text-muted-foreground cursor-not-allowed" />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input value={form.phone} onChange={e => handleChange("phone", e.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input value={form.location} onChange={e => handleChange("location", e.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card p-6 space-y-5">
        <h3 className="text-sm font-semibold text-foreground">Professional Details</h3>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Experience Summary</label>
          <textarea value={form.experience} onChange={e => handleChange("experience", e.target.value)} rows={3}
            className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Education</label>
          <div className="relative">
            <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={form.education} onChange={e => handleChange("education", e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Skills</label>
          <input value={form.skills} onChange={e => handleChange("skills", e.target.value)}
            className="h-10 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Notice Period</label>
            <input value={form.noticePeriod} onChange={e => handleChange("noticePeriod", e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Salary Expectation</label>
            <input value={form.salaryExpectation} onChange={e => handleChange("salaryExpectation", e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
