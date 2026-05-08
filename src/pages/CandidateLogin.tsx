import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { DEMO_MODE, DEMO_CANDIDATE } from "@/config/demoConfig";

export default function CandidateLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { enterDemo } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    if (DEMO_MODE) {
      // In demo mode, any login attempt goes to OTP flow
      sessionStorage.setItem("candidate_signup", JSON.stringify({ name: "Returning User", email, phone: "" }));
      navigate("/candidate/verify-otp");
      setLoading(false);
      return;
    }

    toast({ title: "Real auth not enabled", variant: "destructive" });
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-hero-gradient items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20 backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-accent" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary-foreground mb-4 tracking-tight">HireOps AI</h1>
          <p className="text-primary-foreground/70 text-lg">Candidate Portal</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Sparkles className="h-5 w-5 text-accent-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">HireOps AI</h1>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-1">Welcome Back</h2>
          <p className="text-sm text-muted-foreground mb-8">Sign in to your candidate portal</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required
                className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
                className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <button type="submit" disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent text-accent-foreground font-semibold text-sm shadow-teal hover:brightness-110 transition disabled:opacity-50">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Sign In <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <Link to="/candidate/signup" className="text-xs text-accent hover:underline block">Don't have an account? Sign up</Link>
            <Link to="/login" className="text-xs text-muted-foreground hover:underline block">Internal staff? Login here →</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
