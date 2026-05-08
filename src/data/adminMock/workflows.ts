export interface WorkflowRun {
  id: string;
  status: "success" | "failed" | "running";
  latencyMs: number;
  error: string | null;
  createdAt: string;
}

export interface MockWorkflow {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  triggerType: string;
  lastRun: string;
  successRate: number;
  avgLatency: number;
  runs: WorkflowRun[];
}

function randDate(hoursAgo: number) {
  const d = new Date();
  d.setHours(d.getHours() - Math.floor(Math.random() * hoursAgo));
  return d.toISOString();
}

function genRuns(count: number): WorkflowRun[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `run-${Math.random().toString(36).slice(2, 8)}`,
    status: (["success", "success", "success", "failed", "running"] as const)[i % 5],
    latencyMs: 200 + Math.floor(Math.random() * 4000),
    error: i % 5 === 3 ? "Timeout after 30s — external API unreachable" : null,
    createdAt: randDate(72),
  }));
}

export const initialWorkflows: MockWorkflow[] = [
  { id: "wf1", name: "CV Parser Pipeline", description: "Parse uploaded CVs and extract structured data", enabled: true, triggerType: "Event", lastRun: randDate(2), successRate: 94, avgLatency: 1890, runs: genRuns(8) },
  { id: "wf2", name: "JD Quality Checker", description: "Auto-review JDs for completeness and bias", enabled: true, triggerType: "Event", lastRun: randDate(4), successRate: 98, avgLatency: 2340, runs: genRuns(6) },
  { id: "wf3", name: "Interview Scheduler", description: "Auto-schedule interviews based on panel availability", enabled: true, triggerType: "Cron", lastRun: randDate(1), successRate: 91, avgLatency: 3200, runs: genRuns(10) },
  { id: "wf4", name: "Offer Letter Generator", description: "Generate offer letters from templates", enabled: true, triggerType: "Manual", lastRun: randDate(12), successRate: 100, avgLatency: 1450, runs: genRuns(4) },
  { id: "wf5", name: "Bias Audit Scanner", description: "Nightly scan for scoring bias across pipelines", enabled: true, triggerType: "Cron", lastRun: randDate(8), successRate: 87, avgLatency: 4500, runs: genRuns(12) },
  { id: "wf6", name: "Candidate Notification", description: "Send status updates to candidates via email/SMS", enabled: true, triggerType: "Event", lastRun: randDate(1), successRate: 96, avgLatency: 890, runs: genRuns(15) },
  { id: "wf7", name: "Scorecard Aggregator", description: "Aggregate panel scores into final candidate ranking", enabled: true, triggerType: "Event", lastRun: randDate(3), successRate: 99, avgLatency: 650, runs: genRuns(7) },
  { id: "wf8", name: "Data Retention Cleanup", description: "Delete candidate data past retention period", enabled: false, triggerType: "Cron", lastRun: randDate(168), successRate: 100, avgLatency: 12000, runs: genRuns(3) },
  { id: "wf9", name: "WhatsApp Follow-up", description: "Send WhatsApp follow-ups for pending actions", enabled: false, triggerType: "Cron", lastRun: randDate(48), successRate: 82, avgLatency: 2100, runs: genRuns(5) },
  { id: "wf10", name: "ATS Sync", description: "Bi-directional sync with external ATS", enabled: true, triggerType: "Cron", lastRun: randDate(6), successRate: 89, avgLatency: 3800, runs: genRuns(9) },
  { id: "wf11", name: "Compliance Report", description: "Generate weekly compliance and D&I reports", enabled: false, triggerType: "Cron", lastRun: randDate(168), successRate: 100, avgLatency: 5200, runs: genRuns(4) },
  { id: "wf12", name: "Smart Sourcing", description: "AI-powered candidate sourcing from job boards", enabled: true, triggerType: "Manual", lastRun: randDate(24), successRate: 76, avgLatency: 6100, runs: genRuns(6) },
];
