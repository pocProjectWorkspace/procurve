import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { usePersona } from "@/contexts/PersonaContext";
import { isPathAllowed } from "@/config/roleNavigation";

/** Blocks access to routes not in the current role's nav config.
 *  Admin can access all internal routes. */
export default function RoleRouteGuard({ children }: { children: ReactNode }) {
  const { currentUser } = usePersona();
  const location = useLocation();

  // Admin can access everything
  if (currentUser.persona === "admin") {
    return <>{children}</>;
  }

  if (!isPathAllowed(currentUser.persona, location.pathname)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <>{children}</>;
}
