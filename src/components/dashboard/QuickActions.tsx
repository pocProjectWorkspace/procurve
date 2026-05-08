import { motion } from "framer-motion";
import { Plus, Search, FileText, Video, Users, Sparkles, CheckCircle2, Settings } from "lucide-react";
import { Link } from "react-router-dom";

interface QuickAction {
  label: string;
  icon: any;
  path: string;
}

const actionsByRole: Record<string, QuickAction[]> = {
  recruiter: [
    { label: "New Requisition", icon: Plus, path: "/app/requisitions" },
    { label: "Search Candidates", icon: Search, path: "/app/recruiter/candidates" },
    { label: "AI Sourcing", icon: Sparkles, path: "/app/recruiter/sourcing" },
    { label: "Schedule Interview", icon: Video, path: "/app/interviews" },
  ],
  hr_head: [
    { label: "Review Approvals", icon: CheckCircle2, path: "/app/hr-head/approvals" },
    { label: "Cost per Hire", icon: FileText, path: "/app/hr-head/analytics" },
    { label: "View Analytics", icon: Settings, path: "/app/hr-head/analytics" },
  ],
  requirement_owner: [
    { label: "Create Requisition", icon: Plus, path: "/app/requisitions" },
    { label: "JD Builder", icon: Sparkles, path: "/app/owner/jd-builder" },
    { label: "View Pipeline", icon: Users, path: "/app/pipeline" },
  ],
  panel: [
    { label: "Today's Interviews", icon: Video, path: "/app/panel/today" },
    { label: "Candidate Brief", icon: FileText, path: "/app/panel/brief" },
    { label: "Submit Scorecard", icon: CheckCircle2, path: "/app/panel/scorecard" },
  ],
  hr_team: [
    { label: "HR Cases", icon: Users, path: "/app/hr/cases" },
    { label: "Prepare Offer", icon: FileText, path: "/app/hr/offer" },
    { label: "Comp Review", icon: Settings, path: "/app/hr/compensation" },
  ],
  admin: [
    { label: "Manage Roles", icon: Users, path: "/app/admin/roles" },
    { label: "Workflows", icon: Settings, path: "/app/admin/workflows" },
    { label: "Audit Logs", icon: FileText, path: "/app/admin/audit" },
  ],
};

export default function QuickActions({ role }: { role: string }) {
  const actions = actionsByRole[role] || actionsByRole.recruiter;

  return (
    <div className="rounded-xl border border-border bg-card shadow-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((a, i) => (
          <motion.div key={a.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
            <Link to={a.path}
              className="flex items-center gap-2.5 rounded-lg border border-border bg-background p-3 text-xs font-medium text-foreground hover:border-accent hover:shadow-teal/10 transition-all group">
              <a.icon className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
              {a.label}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
