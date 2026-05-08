import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DollarSign, HelpCircle, Download } from "lucide-react";

const costBreakdown = [
  { label: "Job Board Spend", amount: 2500, color: "bg-primary" },
  { label: "Agency Fees", amount: 0, color: "bg-muted" },
  { label: "Recruiter Time Cost", amount: 1200, color: "bg-accent" },
  { label: "Interview Panel Time Cost", amount: 1000, color: "bg-amber-500" },
  { label: "Background Verification", amount: 800, color: "bg-destructive/60" },
  { label: "Tools & Subscriptions", amount: 2000, color: "bg-primary/60" },
  { label: "Miscellaneous", amount: 1000, color: "bg-muted-foreground/40" },
];

const total = costBreakdown.reduce((s, c) => s + c.amount, 0);

const deptBreakdown = [
  { dept: "Engineering", costPerHire: 9200 },
  { dept: "Sales", costPerHire: 7800 },
  { dept: "Product", costPerHire: 8900 },
  { dept: "Human Resources", costPerHire: 6500 },
  { dept: "Finance", costPerHire: 5800 },
];

export default function HRHeadCostPerHire() {
  const [deptFilter, setDeptFilter] = useState("all");

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Cost per Hire Breakdown</h1>
          <p className="text-sm text-muted-foreground">Detailed cost components for each hire (AED)</p>
        </div>
        <div className="flex gap-2 items-center">
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="h-8 w-44 text-xs"><SelectValue placeholder="All Departments" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {deptBreakdown.map(d => <SelectItem key={d.dept} value={d.dept}>{d.dept}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="text-xs h-8">
            <Download className="h-3 w-3 mr-1" /> Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main breakdown */}
        <div className="col-span-2 space-y-6">
          <div className="rounded-xl border border-border bg-card shadow-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <DollarSign className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">Cost Components</h3>
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="h-3.5 w-3.5 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs text-xs">
                  Cost per Hire = Total hiring spend ÷ Number of hires. Includes direct costs (job boards, agencies) and indirect costs (recruiter time, panel time, tools).
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="space-y-3">
              {costBreakdown.map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="w-48 text-xs text-muted-foreground">{item.label}</span>
                  <div className="flex-1 h-6 rounded bg-muted/30 overflow-hidden">
                    {item.amount > 0 && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.amount / total) * 100}%` }}
                        transition={{ duration: 0.5 }}
                        className={`h-full rounded ${item.color}`}
                      />
                    )}
                  </div>
                  <span className="w-24 text-xs font-medium text-foreground text-right">
                    AED {item.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">Total Cost per Hire</span>
              <span className="text-lg font-bold text-accent">AED {total.toLocaleString()}</span>
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Trend (AED)</h3>
            <div className="space-y-2">
              {[
                { month: "Oct 2025", cost: 9200 },
                { month: "Nov 2025", cost: 8800 },
                { month: "Dec 2025", cost: 8100 },
                { month: "Jan 2026", cost: 8700 },
                { month: "Feb 2026", cost: 8500 },
              ].map(m => (
                <div key={m.month} className="flex items-center gap-3">
                  <span className="w-20 text-xs text-muted-foreground">{m.month}</span>
                  <div className="flex-1 h-5 rounded bg-muted/30 overflow-hidden">
                    <div className="h-full rounded bg-accent/60" style={{ width: `${(m.cost / 10000) * 100}%` }} />
                  </div>
                  <span className="w-20 text-xs font-medium text-foreground text-right">AED {m.cost.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">By Department</h3>
            <div className="space-y-2">
              {deptBreakdown.map(d => (
                <div key={d.dept} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{d.dept}</span>
                  <span className="text-foreground font-medium">AED {d.costPerHire.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card shadow-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Key Insights</h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>• Tools & Subscriptions account for <span className="text-foreground font-medium">24%</span> of total cost</p>
              <p>• Agency fees are <span className="text-accent font-medium">AED 0</span> — all sourcing is in-house</p>
              <p>• Engineering hires cost <span className="text-foreground font-medium">59% more</span> than Finance hires</p>
              <p>• Cost per hire decreased <span className="text-accent font-medium">7.6%</span> over last 5 months</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
