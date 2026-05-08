import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { roleLandingPaths } from "@/config/roleNavigation";
import { useAuth } from "@/hooks/useAuth";
import {
  Sparkles, ArrowRight, FileText, Users, Brain, Video,
  BriefcaseBusiness, Shield, CheckCircle2, Zap, Globe,
  BarChart3, Clock, MessageSquare, Bell, ChevronRight,
  X, UserCheck, ClipboardCheck, Cog
} from "lucide-react";
import type { Persona } from "@/types/hiring";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const outcomes = [
  { icon: Clock, text: "Reduce Time-to-Hire with automated sourcing + scheduling" },
  { icon: BarChart3, text: "Improve quality-of-hire using weighted scoring + psychometric overlays" },
  { icon: Video, text: "Standardize interviews with AI transcripts, highlights, and structured feedback" },
  { icon: MessageSquare, text: "Improve candidate experience with transparency and self-service" },
  { icon: Shield, text: "Role-based security and compliance-first data handling" },
  { icon: Zap, text: "End-to-end automation from requisition to offer" },
];

const personas = [
  { label: "Requirement Owner", desc: "Create JDs, define skills, manage requisitions" },
  { label: "HR Head", desc: "Approve, review feasibility, budget oversight" },
  { label: "HR Team", desc: "HR rounds, compensation, offer management" },
  { label: "Recruiter", desc: "Sourcing, pipeline, interview coordination" },
  { label: "Interview Panel", desc: "Scorecards, candidate briefs, feedback" },
  { label: "Candidate", desc: "Apply, track, AI assistant, interview" },
];

const pillars = [
  {
    icon: FileText,
    title: "Intelligent Requisition & Approval",
    items: [
      "AI JD generation with org/dept/role context",
      "Weighted skill frameworks & priorities",
      "Budget & feasibility alignment",
      "Role-level governance & approval chains",
    ],
  },
  {
    icon: Users,
    title: "Autonomous Sourcing & Scoring",
    items: [
      "Multi-channel sourcing & deduplication",
      "Profile enrichment via WhatsApp & AI",
      "Multi-factor AI scoring & shortlisting",
      "Risk prediction & bias detection",
    ],
  },
  {
    icon: Video,
    title: "Interview Intelligence & Collaboration",
    items: [
      "Calendar-integrated scheduling",
      "Real-time video interviews",
      "Transcript analytics & highlights",
      "Structured panel feedback & scorecards",
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics, Automation & Governance",
    items: [
      "Workflow automation & triggers",
      "Multi-channel notifications",
      "Hiring dashboards & KPI tracking",
      "Audit logs & compliance controls",
    ],
  },
];

interface RoleOption {
  role: Persona;
  label: string;
  icon: any;
  color: string;
  desc: string;
}

const internalRoles: RoleOption[] = [
  { role: "hr_head", label: "HR Head", icon: ClipboardCheck, color: "bg-purple-500/10 text-purple-400 border-purple-500/20", desc: "Approvals, feasibility, budget oversight" },
  { role: "hr_team", label: "HR Team", icon: BriefcaseBusiness, color: "bg-blue-500/10 text-blue-400 border-blue-500/20", desc: "HR rounds, compensation, offers" },
  { role: "recruiter", label: "Recruiter", icon: Users, color: "bg-accent/10 text-accent border-accent/20", desc: "Sourcing, pipeline, scheduling" },
  { role: "panel", label: "Interview Panel", icon: Video, color: "bg-gold/10 text-gold border-gold/20", desc: "Scorecards, briefs, feedback" },
  { role: "requirement_owner", label: "Requirement Owner", icon: FileText, color: "bg-orange-500/10 text-orange-400 border-orange-500/20", desc: "JD creation, skill weights, requisitions" },
  { role: "admin", label: "Admin", icon: Cog, color: "bg-destructive/10 text-destructive border-destructive/20", desc: "Global settings, integrations, audit" },
];

export default function Landing() {
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const { enterDemo } = useAuth();
  const navigate = useNavigate();

  function handleRoleSelect(role: Persona) {
    enterDemo(role);
    const landing = roleLandingPaths[role] || "/app/dashboard";
    navigate(landing, { replace: true });
    setShowLoginPopup(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">HireOps AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#outcomes" className="hover:text-foreground transition-colors">Outcomes</a>
            <a href="#platform" className="hover:text-foreground transition-colors">Platform</a>
            <a href="#personas" className="hover:text-foreground transition-colors">Personas</a>
          </div>
          <button
            onClick={() => setShowLoginPopup(true)}
            className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-teal hover:brightness-110 transition"
          >
            Launch Portal <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </nav>

      {/* Login Popup */}
      <AnimatePresence>
        {showLoginPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            onClick={() => setShowLoginPopup(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-border bg-card shadow-elevated overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-primary/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">Enter Demo Portal</h2>
                    <p className="text-xs text-muted-foreground">Choose a role to explore</p>
                  </div>
                </div>
                <button onClick={() => setShowLoginPopup(false)} className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-muted transition-colors">
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              {/* Internal Staff Roles */}
              <div className="p-6">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Internal Staff Login</p>
                <div className="grid grid-cols-2 gap-2">
                  {internalRoles.map((r) => (
                    <button
                      key={r.role}
                      onClick={() => handleRoleSelect(r.role)}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all hover:shadow-elevated hover:scale-[1.02] ${r.color}`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background/50">
                        <r.icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">{r.label}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{r.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Candidate Portal */}
                <div className="mt-5 pt-5 border-t border-border">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Candidate Portal</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleRoleSelect("candidate")}
                      className="flex items-center gap-3 rounded-xl border bg-accent/10 text-accent border-accent/20 p-3.5 text-left transition-all hover:shadow-elevated hover:scale-[1.02]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background/50">
                        <UserCheck className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Candidate</p>
                        <p className="text-[10px] text-muted-foreground">Apply, track & AI coach</p>
                      </div>
                    </button>
                    <Link
                      to="/candidate/signup"
                      className="flex items-center gap-3 rounded-xl border border-border p-3.5 text-left transition-all hover:shadow-elevated hover:scale-[1.02] hover:border-accent/40"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <ArrowRight className="h-4.5 w-4.5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Sign Up</p>
                        <p className="text-[10px] text-muted-foreground">OTP verification</p>
                      </div>
                    </Link>
                  </div>
                </div>

                <p className="mt-4 text-center text-[10px] text-muted-foreground">
                  Demo mode — no real credentials required
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold text-accent mb-5">
              <Sparkles className="h-3.5 w-3.5" /> AI-Mediated Recruitment Ecosystem
            </div>
            <h1 className="font-heading font-bold text-primary-foreground tracking-tight leading-none mb-2">
              <span className="text-4xl md:text-[3.25rem]">AI-Powered Talent Acquisition</span>
              <br />
              <span className="text-gradient-teal text-2xl md:text-3xl font-bold">From Requisition to Offer</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base text-primary-foreground/60 leading-relaxed mt-5 mb-8">
              Built on adaptive machine intelligence, HireOps AI delivers autonomous sourcing, contextual candidate enrichment, multi-factor scoring, structured interview orchestration, transcript analytics, predictive risk modeling, and executive-grade hiring insights in one unified platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setShowLoginPopup(true)}
                className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-teal hover:brightness-110 transition"
              >
                Explore Portal <ArrowRight className="h-4 w-4" />
              </button>
              <Link to="/candidate/signup" className="flex items-center gap-2 rounded-lg border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition">
                Candidate Sign Up
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { val: "60%", label: "Faster Hiring" },
              { val: "7", label: "Role Personas" },
              { val: "AI", label: "Scoring & Screening" },
              { val: "24/7", label: "Candidate Assistant" },
            ].map((s, i) => (
              <div key={i} className="rounded-xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 p-4">
                <p className="text-2xl font-bold text-accent">{s.val}</p>
                <p className="text-xs text-primary-foreground/50 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="absolute top-1/4 -left-32 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      </section>

      {/* Key Outcomes */}
      <section id="outcomes" className="py-20 bg-muted/30">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-3xl font-bold text-foreground text-center mb-12">
            Key Outcomes
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {outcomes.map((o, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <o.icon className="h-5 w-5 text-accent" />
                </div>
                <p className="text-sm text-foreground leading-relaxed">{o.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified AI Hiring Platform */}
      <section id="platform" className="py-20 bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-14">
            <h2 className="text-3xl font-bold text-foreground mb-3">Unified AI Hiring Platform</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Four capability pillars that orchestrate the entire hiring lifecycle — from requisition to offer.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((p, i) => (
              <motion.div key={p.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="rounded-xl border border-border bg-card p-6 shadow-card hover:shadow-elevated transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <p.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{p.title}</h3>
                </div>
                <ul className="space-y-2">
                  {p.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personas */}
      <section id="personas" className="py-20 bg-muted/30">
        <div className="mx-auto max-w-5xl px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-3xl font-bold text-foreground text-center mb-4">
            Built for Every Stakeholder
          </motion.h2>
          <p className="text-center text-muted-foreground mb-12">Six dedicated portals, one unified platform</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {personas.map((p, i) => (
              <motion.div key={p.label} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="rounded-xl border border-border bg-card p-5 shadow-card hover:border-accent/40 transition-colors">
                <h3 className="text-sm font-bold text-foreground mb-1">{p.label}</h3>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Multilingual */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-bold text-foreground">Multilingual & RTL Ready</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            The portal supports multilingual UI with RTL/LTR layouts. Interview conferencing can optionally enable real-time captions and translation for global hiring.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Ready to Transform Your Hiring?</h2>
          <p className="text-primary-foreground/60 mb-8">Experience the full platform with our interactive demo — no signup required.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setShowLoginPopup(true)}
              className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-teal hover:brightness-110 transition"
            >
              Try Demo <ArrowRight className="h-4 w-4" />
            </button>
            <Link to="/candidate/signup" className="flex items-center gap-2 rounded-lg border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition">
              Create a Requisition
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-bold text-foreground">HireOps AI</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 HireOps AI. AI-Mediated Recruitment Ecosystem.</p>
        </div>
      </footer>
    </div>
  );
}
