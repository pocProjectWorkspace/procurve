import { Navigate } from "react-router-dom";
import { usePersona } from "@/contexts/PersonaContext";
import { roleLandingPaths, roleNavItems } from "@/config/roleNavigation";

/** Redirects /app/dashboard to the user's role-specific landing page */
export default function RoleRedirect() {
  const { currentUser } = usePersona();
  const landing = roleLandingPaths[currentUser.persona];
  // If the landing is a candidate path but user is in internal portal, use first nav item
  if (landing.startsWith("/candidate/")) {
    return <Navigate to="/candidate/dashboard" replace />;
  }
  // For roles without a dashboard path (e.g. panel, owner), use first nav item
  const firstNav = roleNavItems[currentUser.persona]?.[0]?.path;
  return <Navigate to={firstNav || landing} replace />;
}
