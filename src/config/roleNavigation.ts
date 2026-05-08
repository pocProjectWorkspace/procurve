import {
  LayoutDashboard, FileText, Users, Video, Settings, Bot,
  ClipboardCheck, TrendingUp, UserCheck, Calendar, BriefcaseBusiness,
  Sparkles, Shield, Cog, Globe, BarChart3, BookOpen,
  FileCheck, DollarSign, FolderOpen, Bell, History, Eye,
  Brain, AlertTriangle, Search, Clock, Sliders, PanelTop,
  Scale, Megaphone, MessageSquare, Wrench
} from "lucide-react";
import type { Persona } from "@/types/hiring";

export interface NavItem {
  label: string;
  icon: any;
  path: string;
}

export const roleLandingPaths: Record<Persona, string> = {
  requirement_owner: "/app/owner/dashboard",
  hr_head: "/app/hr-head/dashboard",
  recruiter: "/app/recruiter/dashboard",
  panel: "/app/panel/dashboard",
  hr_team: "/app/hr-team/cases",
  candidate: "/candidate/dashboard",
  admin: "/app/admin/dashboard",
};

export const roleNavItems: Record<Persona, NavItem[]> = {
  candidate: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/candidate/dashboard" },
    { label: "Applications", icon: FileText, path: "/candidate/applications" },
    { label: "Interviews", icon: Video, path: "/candidate/interviews" },
    { label: "AI Coach", icon: Bot, path: "/candidate/ai-coach" },
    { label: "Documents", icon: FolderOpen, path: "/candidate/documents" },
    { label: "Profile", icon: UserCheck, path: "/candidate/profile" },
  ],

  hr_head: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/app/hr-head/dashboard" },
    { label: "Approvals", icon: ClipboardCheck, path: "/app/hr-head/approvals" },
    { label: "Market Intelligence", icon: Brain, path: "/app/hr-head/market-intelligence" },
    { label: "Feasibility", icon: TrendingUp, path: "/app/hr-head/feasibility" },
    { label: "Analytics", icon: BarChart3, path: "/app/hr-head/analytics" },
    { label: "Governance", icon: Shield, path: "/app/hr-head/governance" },
    { label: "Audit & Compliance", icon: Eye, path: "/app/hr-head/audit" },
  ],

  hr_team: [
    { label: "HR Cases", icon: FolderOpen, path: "/app/hr-team/cases" },
    { label: "HR Round Scheduler", icon: Calendar, path: "/app/hr-team/hr-rounds" },
    { label: "Comp & Offers", icon: DollarSign, path: "/app/hr-team/offers" },
    { label: "Documents & Verification", icon: FileCheck, path: "/app/hr-team/documents" },
    { label: "HR Analytics", icon: BarChart3, path: "/app/hr-team/analytics" },
    { label: "Case Audit", icon: Eye, path: "/app/hr-team/audit" },
    { label: "Templates & Policies", icon: BookOpen, path: "/app/hr-team/templates" },
  ],

  recruiter: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/app/recruiter/dashboard" },
    { label: "Jobs / Requisitions", icon: FileText, path: "/app/recruiter/requisitions" },
    { label: "Candidates", icon: Users, path: "/app/recruiter/candidates" },
    { label: "AI Shortlist", icon: Sparkles, path: "/app/recruiter/shortlist" },
    { label: "Scheduling", icon: Calendar, path: "/app/recruiter/scheduling" },
    { label: "Missing Info Tracker", icon: AlertTriangle, path: "/app/recruiter/missing-info" },
  ],

  panel: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/app/panel/dashboard" },
    { label: "All Interviews", icon: Calendar, path: "/app/panel/interviews" },
    { label: "Live Monitor", icon: Video, path: "/app/panel/monitor" },
    { label: "Feedback", icon: ClipboardCheck, path: "/app/panel/feedback" },
    { label: "Past Interviews", icon: History, path: "/app/panel/history" },
  ],

  requirement_owner: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/app/owner/dashboard" },
    { label: "My Requisitions", icon: FileText, path: "/app/owner/requisitions" },
    { label: "JD Library", icon: BookOpen, path: "/app/owner/jd-library" },
    { label: "JD Builder", icon: Sparkles, path: "/app/owner/jd-builder" },
    { label: "Skill Weighting", icon: Sliders, path: "/app/owner/skill-weights" },
    { label: "Panel Setup", icon: PanelTop, path: "/app/owner/panel-setup" },
    { label: "Approval Tracker", icon: ClipboardCheck, path: "/app/owner/approvals" },
    { label: "Insights", icon: BarChart3, path: "/app/owner/insights" },
  ],

  admin: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/app/admin/dashboard" },
    { label: "Global Settings", icon: Cog, path: "/app/admin/settings" },
    { label: "Users & Roles", icon: Shield, path: "/app/admin/users" },
    { label: "AI Settings", icon: Brain, path: "/app/admin/ai-settings" },
    { label: "Workflows", icon: BarChart3, path: "/app/admin/workflows" },
    { label: "Integrations", icon: Globe, path: "/app/admin/integrations" },
    { label: "Theme / Branding", icon: BookOpen, path: "/app/admin/branding" },
    { label: "Audit & Compliance", icon: Eye, path: "/app/admin/audit" },
    { label: "Thresholds & Bias Shield", icon: Scale, path: "/app/admin/thresholds" },
    { label: "Messaging", icon: MessageSquare, path: "/app/admin/messaging" },
    { label: "System Setup", icon: Wrench, path: "/app/admin/system-setup" },
  ],
};

/** All allowed paths for a given role */
export function getAllowedPaths(role: Persona): string[] {
  return roleNavItems[role].map((item) => item.path);
}

/** Extra dynamic route prefixes allowed per role */
const roleDynamicPrefixes: Partial<Record<Persona, string[]>> = {
  panel: ["/app/panel/candidate/", "/app/panel/interview/", "/app/panel/scorecard/", "/app/panel/interviews", "/app/panel/monitor"],
  recruiter: ["/app/recruiter/requisitions/", "/app/recruiter/interviews/", "/app/recruiter/analytics", "/app/recruiter/ai-shortlist"],
  requirement_owner: ["/app/owner/requisitions/"],
  hr_head: ["/app/hr-head/", "/app/owner/requisitions/", "/app/owner/jd-builder", "/app/owner/skill-weights", "/app/owner/panel-setup"],
  admin: ["/app/admin/system-setup"],
};

/** Check if a path is allowed for a role (prefix match for nested routes) */
export function isPathAllowed(role: Persona, path: string): boolean {
  const allowed = getAllowedPaths(role);
  if (allowed.some((a) => path === a || path.startsWith(a + "/"))) return true;
  const dynamicPrefixes = roleDynamicPrefixes[role];
  if (dynamicPrefixes) {
    return dynamicPrefixes.some((prefix) => path.startsWith(prefix));
  }
  return false;
}
