import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles, Mail, Lock, ArrowRight, ArrowLeft, Loader2,
  ClipboardCheck, BriefcaseBusiness, Users, Video, FileText, Cog
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { DEMO_MODE } from "@/config/demoConfig";
import { roleLandingPaths } from "@/config/roleNavigation";
import type { Persona } from "@/types/hiring";

interface RoleOption {
  role: Persona;
  label: string;
  icon: any;
  color: string;
  desc: string;
  email: string;
}

const roleOptions: RoleOption[] = [
  { role: "hr_head", label: "HR Head", icon: ClipboardCheck, color: "border-purple-500/30 hover:border-purple-500/60 hover:bg-purple-500/5", desc: "Approvals, feasibility, budget oversight", email: "hrhead@yourhiringpartner.com" },
  { role: "hr_team", label: "HR Team", icon: BriefcaseBusiness, color: "border-blue-500/30 hover:border-blue-500/60 hover:bg-blue-500/5", desc: "HR rounds, compensation, offers", email: "hrteam@yourhiringpartner.com" },
  { role: "recruiter", label: "Recruiter", icon: Users, color: "border-accent/30 hover:border-accent/60 hover:bg-accent/5", desc: "Sourcing, pipeline, scheduling", email: "recruiter@yourhiringpartner.com" },
  { role: "panel", label: "Interview Panel", icon: Video, color: "border-amber-500/30 hover:border-amber-500/60 hover:bg-amber-500/5", desc: "Scorecards, briefs, feedback", email: "panel@yourhiringpartner.com" },
  { role: "requirement_owner", label: "Requirement Owner", icon: FileText, color: "border-orange-500/30 hover:border-orange-500/60 hover:bg-orange-500/5", desc: "JD creation, skill weights, requisitions", email: "owner@yourhiringpartner.com" },
  { role: "admin", label: "Admin", icon: Cog, color: "border-destructive/30 hover:border-destructive/60 hover:bg-destructive/5", desc: "Global settings, integrations, audit", email: "admin@yourhiringpartner.com" },
];

export default function InternalLogin() {
  const [selectedRole, setSelectedRole] = useState<RoleOption | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { enterDemo } = useAuth();
  const navigate = useNavigate();

  function handleRoleSelect(option: RoleOption) {
    setSelectedRole(option);
    setEmail(option.email);
    setPassword("123456");
  }

  function handleBack() {
    setSelectedRole(null);
    setEmail("");
    setPassword("");
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRole) return;
    setLoading(true);

    if (DEMO_MODE) {
      enterDemo(selectedRole.role);
      const landing = roleLandingPaths[selectedRole.role];
      navigate(landing, { replace: true });
      setLoading(false);
      return;
    }

    // Real auth would go here
    toast({ title: "Real auth not enabled", description: "Set DEMO_MODE=false and configure auth.", variant: "destructive" });
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex">
      {/* Left branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-hero-gradient items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20 backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-accent" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary-foreground mb-4 tracking-tight">HireOps AI</h1>
          <p className="text-primary-foreground/70 text-lg">Internal Staff Portal</p>
          <div className="mt-12 grid grid-cols-3 gap-4 text-primary-foreground/50 text-xs">
            <div className="rounded-xl bg-primary-foreground/5 backdrop-blur-sm p-3">
              <p className="text-2xl font-bold text-accent mb-1">6</p>
              <p>Roles</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/5 backdrop-blur-sm p-3">
              <p className="text-2xl font-bold text-accent mb-1">AI</p>
              <p>Scoring</p>
            </div>
            <div className="rounded-xl bg-primary-foreground/5 backdrop-blur-sm p-3">
              <p className="text-2xl font-bold text-accent mb-1">60%</p>
              <p>Faster</p>
            </div>
          </div>
          {DEMO_MODE && (
            <div className="mt-8 rounded-xl bg-primary-foreground/10 backdrop-blur-sm p-4 text-left">
              <p className="text-xs font-semibold text-accent mb-2">Demo Mode Active</p>
              <p className="text-xs text-primary-foreground/60">Select a role to auto-fill credentials. Password: 123456</p>
            </div>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-lg">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">HireOps AI</h1>
          </div>

          <AnimatePresence mode="wait">
            {!selectedRole ? (
              /* Step 1: Role Selection */
              <motion.div
                key="roles"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-1">Select Your Role</h2>
                <p className="text-sm text-muted-foreground mb-6">Choose your role to access the portal</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {roleOptions.map((option) => (
                    <button
                      key={option.role}
                      onClick={() => handleRoleSelect(option)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${option.color}`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <option.icon className="h-5 w-5 text-foreground" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">{option.label}</p>
                        <p className="text-[11px] text-muted-foreground truncate">{option.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <a href="/candidate/signup" className="text-xs text-accent hover:underline">Looking for Candidate Portal? →</a>
                </div>
              </motion.div>
            ) : (
              /* Step 2: Login Form */
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to role selection
                </button>

                <div className="flex items-center gap-3 mb-6 p-3 rounded-xl border border-border bg-muted/30">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                    <selectedRole.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Logging in as {selectedRole.label}</p>
                    <p className="text-[11px] text-muted-foreground">{selectedRole.desc}</p>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-foreground mb-1">Sign In</h2>
                <p className="text-sm text-muted-foreground mb-6">Enter your credentials to continue</p>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm shadow-teal hover:brightness-110 transition disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Sign In as {selectedRole.label} <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>

                {DEMO_MODE && (
                  <p className="mt-4 text-center text-[10px] text-muted-foreground">
                    Demo mode — credentials are pre-filled
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
