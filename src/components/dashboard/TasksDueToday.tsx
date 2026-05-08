import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  title: string;
  due: string;
  done: boolean;
}

const tasksByRole: Record<string, Task[]> = {
  recruiter: [
    { id: "1", title: "Review 5 new applicants for React Dev role", due: "11:00 AM", done: false },
    { id: "2", title: "Schedule Interview 2 for Emily Zhang", due: "12:00 PM", done: false },
    { id: "3", title: "Send shortlist to Arjun Mehta", due: "2:00 PM", done: true },
  ],
  hr_head: [
    { id: "1", title: "Approve REQ-002: Product Manager", due: "10:00 AM", done: false },
    { id: "2", title: "Review market benchmark for DevOps", due: "1:00 PM", done: false },
  ],
  requirement_owner: [
    { id: "1", title: "Finalize JD for UX Designer", due: "11:00 AM", done: false },
    { id: "2", title: "Review candidate shortlist", due: "3:00 PM", done: false },
  ],
  panel: [
    { id: "1", title: "Review candidate brief — Emily Zhang", due: "1:30 PM", done: false },
    { id: "2", title: "Submit scorecard for Raj Patel", due: "5:00 PM", done: false },
  ],
  hr_team: [
    { id: "1", title: "Prepare comp package for Raj Patel", due: "10:00 AM", done: false },
    { id: "2", title: "Schedule HR round — Emily Zhang", due: "2:00 PM", done: false },
  ],
  admin: [
    { id: "1", title: "Review new user role requests", due: "9:00 AM", done: false },
    { id: "2", title: "Update scoring config weights", due: "4:00 PM", done: true },
  ],
};

export default function TasksDueToday({ role }: { role: string }) {
  const tasks = tasksByRole[role] || tasksByRole.recruiter;

  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-foreground">My Tasks Due Today</h3>
        </div>
        <span className="text-xs text-muted-foreground">{tasks.filter(t => !t.done).length} pending</span>
      </div>
      <div className="divide-y divide-border">
        {tasks.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 px-5 py-3 hover:bg-muted/50 transition-colors"
          >
            {task.done ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-muted-foreground/40" />
            )}
            <p className={cn("flex-1 text-sm", task.done ? "text-muted-foreground line-through" : "text-foreground")}>
              {task.title}
            </p>
            <span className="text-xs text-muted-foreground">{task.due}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
