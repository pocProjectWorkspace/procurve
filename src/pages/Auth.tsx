import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

/** Update the Auth.tsx page to redirect to the new login page */
export default function Auth() {
  const { user, isDemo } = useAuth();
  const navigate = useNavigate();

  // Redirect to appropriate portal
  if (user || isDemo) {
    window.location.href = "/app/dashboard";
    return null;
  }

  // Redirect to the new login page
  window.location.href = "/login";
  return null;
}
