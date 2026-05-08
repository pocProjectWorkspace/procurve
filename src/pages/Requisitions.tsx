import { useNavigate } from "react-router-dom";
import { mockRequisitions } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Plus, FileText, Users, DollarSign } from "lucide-react";

const statusStyles: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  pending_approval: "bg-gold/15 text-gold",
  approved: "bg-accent/15 text-accent",
  sourcing: "bg-primary/10 text-primary",
  interviewing: "bg-teal/15 text-teal",
  closed: "bg-muted text-muted-foreground",
};

const statusLabels: Record<string, string> = {
  draft: "Draft",
  pending_approval: "Pending Approval",
  approved: "Approved",
  sourcing: "AI Sourcing",
  interviewing: "Interviewing",
  closed: "Closed",
};

export default function Requisitions() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Requisitions</h1>
          <p className="text-sm text-muted-foreground">Manage hiring requests and job definitions</p>
        </div>
        <button
          className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-teal hover:brightness-110 transition"
          onClick={() => navigate("/app/recruiter/requisitions/new")}
        >
          <Plus className="h-4 w-4" />
          New Requisition
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {mockRequisitions.map((req, i) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">{req.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{req.department} · {req.id}</p>
              </div>
              <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-semibold", statusStyles[req.status])}>
                {statusLabels[req.status]}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {req.skills.map(s => (
                <span
                  key={s.name}
                  className={cn(
                    "rounded-md px-2 py-0.5 text-[10px] font-medium",
                    s.mustHave ? "bg-accent/10 text-accent border border-accent/20" : "bg-muted text-muted-foreground"
                  )}
                >
                  {s.name} ({s.weight})
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Users className="h-3 w-3" />{req.candidates} candidates</span>
              <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />{req.budget}</span>
              <span className="flex items-center gap-1"><FileText className="h-3 w-3" />{req.rounds} rounds</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
