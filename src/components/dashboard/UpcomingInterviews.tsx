import { mockInterviews } from "@/data/mockData";
import { motion } from "framer-motion";
import { Video, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UpcomingInterviews() {
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <Video className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-foreground">Upcoming Interviews</h3>
        </div>
      </div>
      <div className="divide-y divide-border">
        {mockInterviews.map((interview, i) => (
          <motion.div
            key={interview.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="px-5 py-4 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">{interview.candidateName}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{interview.role} · Round {interview.round}</p>
              </div>
              <button className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground shadow-teal hover:brightness-110 transition">
                Join Call
              </button>
            </div>
            <div className="mt-2.5 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{interview.time}</span>
              <span className="flex items-center gap-1"><Users className="h-3 w-3" />{interview.panelMembers.join(", ")}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
