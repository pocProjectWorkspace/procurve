import { mockRequisitions } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { FileText, ChevronRight } from "lucide-react";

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

export default function RequisitionList() {
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-foreground">Active Requisitions</h3>
        </div>
        <span className="text-xs text-muted-foreground">{mockRequisitions.length} roles</span>
      </div>
      <div className="divide-y divide-border">
        {mockRequisitions.map((req, i) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between px-5 py-3.5 hover:bg-muted/50 transition-colors cursor-pointer group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{req.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{req.department} · {req.id}</p>
            </div>
            <div className="flex items-center gap-3">
              {req.candidates > 0 && (
                <span className="text-xs text-muted-foreground">{req.candidates} candidates</span>
              )}
              <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-semibold", statusStyles[req.status])}>
                {statusLabels[req.status]}
              </span>
              <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-accent transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
