import { useEffect, useState, createContext, useContext, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";
import type { Persona } from "@/types/hiring";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  role: Persona | null;
  profile: { name: string; email: string; department?: string; avatar_url?: string } | null;
  signOut: () => Promise<void>;
  isDemo: boolean;
  enterDemo: (role: Persona, name?: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<Persona | null>(null);
  const [profile, setProfile] = useState<AuthContextType["profile"]>(null);
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        // Defer DB calls to avoid deadlock with auth state
        setTimeout(() => fetchUserData(session.user.id), 0);
      } else {
        setRole(null);
        setProfile(null);
        setLoading(false);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserData(session.user.id);
      } else {
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchUserData(userId: string) {
    try {
      const [profileRes, roleRes] = await Promise.all([
        supabase.from("profiles").select("name, email, department, avatar_url").eq("user_id", userId).single(),
        supabase.from("user_roles").select("role").eq("user_id", userId).limit(1).single(),
      ]);

      if (profileRes.data) {
        setProfile(profileRes.data);
      }
      if (roleRes.data) {
        setRole(roleRes.data.role as Persona);
      }
    } catch (e) {
      console.error("Error fetching user data:", e);
    } finally {
      setLoading(false);
    }
  }

  function enterDemo(demoRole: Persona, overrideName?: string) {
    const demoLabels: Record<Persona, { name: string; dept: string }> = {
      recruiter: { name: "Nasreen Fathima", dept: "Talent Acquisition" },
      hr_head: { name: "Sara Al Maktoum", dept: "Human Resources" },
      requirement_owner: { name: "Ahmed Khan", dept: "Engineering" },
      panel: { name: "David Chen", dept: "Engineering" },
      hr_team: { name: "Fatima Al Zahra", dept: "Human Resources" },
      candidate: { name: "Candidate", dept: "" },
      admin: { name: "Ravi Sharma", dept: "IT" },
    };
    const info = demoLabels[demoRole];
    const displayName = overrideName || info.name;
    setUser({ id: "demo-user" } as User);
    setRole(demoRole);
    setProfile({ name: displayName, email: `${demoRole}@yourhiringpartner.com`, department: info.dept });
    setIsDemo(true);
    setLoading(false);
  }

  async function signOut() {
    if (isDemo) {
      setUser(null); setRole(null); setProfile(null); setIsDemo(false);
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setRole(null);
    setProfile(null);
  }

  return (
    <AuthContext.Provider value={{ user, session, loading, role, profile, signOut, isDemo, enterDemo }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
