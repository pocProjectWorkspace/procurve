import React, { createContext, useContext, useState, ReactNode } from "react";
import { Persona, UserProfile } from "@/types/hiring";
import { useAuth } from "@/hooks/useAuth";

interface PersonaContextType {
  currentUser: UserProfile;
  setPersona: (p: Persona) => void;
}

const PersonaContext = createContext<PersonaContextType | null>(null);

export function PersonaProvider({ children }: { children: ReactNode }) {
  const { user, role, profile } = useAuth();
  const [overridePersona, setOverridePersona] = useState<Persona | null>(null);

  const effectiveRole = overridePersona || role || "candidate";

  const currentUser: UserProfile = {
    id: user?.id || "0",
    name: profile?.name || user?.email?.split("@")[0] || "User",
    email: profile?.email || user?.email || "",
    persona: effectiveRole,
    department: profile?.department || undefined,
    avatar: profile?.avatar_url || undefined,
  };

  return (
    <PersonaContext.Provider value={{ currentUser, setPersona: setOverridePersona }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error("usePersona must be used within PersonaProvider");
  return ctx;
}
