import { ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { roleLandingPaths } from "@/config/roleNavigation";
import type { Persona } from "@/types/hiring";

export default function Forbidden() {
  const { role } = useAuth();
  const landing = roleLandingPaths[(role as Persona) || "candidate"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
      <ShieldAlert className="h-16 w-16 text-destructive" />
      <h1 className="text-2xl font-bold text-foreground">403 — Access Denied</h1>
      <p className="text-muted-foreground text-sm max-w-md text-center">
        You don't have permission to view this page. Contact your administrator if you believe this is an error.
      </p>
      <Link
        to={landing}
        className="mt-4 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 transition"
      >
        Go to My Dashboard
      </Link>
    </div>
  );
}
