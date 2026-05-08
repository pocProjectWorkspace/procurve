import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  accent?: boolean;
  href?: string;
}

export default function StatCard({ label, value, icon: Icon, trend, trendUp, accent, href }: StatCardProps) {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={href ? () => navigate(href) : undefined}
      className={cn(
        "rounded-[14px] border border-[hsl(224_20%_92%)] p-5 shadow-[0_8px_24px_rgba(16,24,40,0.08)] transition-shadow hover:shadow-elevated",
        accent ? "bg-primary text-primary-foreground" : "bg-card",
        href && "cursor-pointer"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={cn("text-xs font-semibold font-body", accent ? "text-primary-foreground/70" : "text-muted-foreground")}>
            {label}
          </p>
          <p className="mt-1.5 text-2xl font-bold font-heading tracking-tight">{value}</p>
          {trend && (
            <p className={cn(
              "mt-1 text-xs font-medium",
              accent ? "text-primary-foreground/80" : trendUp ? "text-accent" : "text-destructive"
            )}>
              {trend}
            </p>
          )}
        </div>
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg",
          accent ? "bg-primary-foreground/15" : "bg-muted"
        )}>
          <Icon className={cn("h-5 w-5", accent ? "text-primary-foreground" : "text-accent")} />
        </div>
      </div>
    </motion.div>
  );
}
