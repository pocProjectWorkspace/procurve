import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Activity, ChevronDown, ChevronRight, RefreshCw, CheckCircle2, XCircle, Loader2, Play, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { initialWorkflows, type MockWorkflow, type WorkflowRun } from "@/data/adminMock/workflows";

const runStatusConfig: Record<string, { icon: any; color: string }> = {
  success: { icon: CheckCircle2, color: "text-green-500" },
  failed: { icon: XCircle, color: "text-destructive" },
  running: { icon: Loader2, color: "text-accent animate-spin" },
};

export default function AdminWorkflows() {
  const [workflows, setWorkflows] = useState<MockWorkflow[]>(initialWorkflows);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [runsDrawer, setRunsDrawer] = useState<MockWorkflow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  function toggleEnabled(id: string) {
    setWorkflows((prev) => prev.map((wf) => wf.id === id ? { ...wf, enabled: !wf.enabled } : wf));
    toast({ title: "Workflow updated" });
  }

  function runNow(id: string) {
    const now = new Date().toISOString();
    const newRun: WorkflowRun = {
      id: `run-${Date.now()}`, status: "running", latencyMs: 0, error: null, createdAt: now,
    };
    setWorkflows((prev) => prev.map((wf) =>
      wf.id === id ? { ...wf, lastRun: now, runs: [newRun, ...wf.runs] } : wf
    ));
    toast({ title: "Workflow triggered", description: "Run started" });
    // Simulate completion
    setTimeout(() => {
      setWorkflows((prev) => prev.map((wf) =>
        wf.id === id ? {
          ...wf,
          runs: wf.runs.map((r) => r.id === newRun.id ? { ...r, status: "success" as const, latencyMs: 1200 + Math.floor(Math.random() * 2000) } : r),
        } : wf
      ));
      toast({ title: "Run completed ✓" });
    }, 2000);
  }

  function retryRun(wfId: string, runId: string) {
    setWorkflows((prev) => prev.map((wf) =>
      wf.id === wfId ? {
        ...wf,
        runs: wf.runs.map((r) => r.id === runId ? { ...r, status: "running" as const, error: null } : r),
      } : wf
    ));
    toast({ title: "Retrying run…" });
    setTimeout(() => {
      setWorkflows((prev) => prev.map((wf) =>
        wf.id === wfId ? {
          ...wf,
          runs: wf.runs.map((r) => r.id === runId ? { ...r, status: "success" as const, latencyMs: 900 + Math.floor(Math.random() * 1500) } : r),
        } : wf
      ));
      toast({ title: "Retry succeeded ✓" });
    }, 1500);
  }

  function handleCreate() {
    if (!newName) return;
    const wf: MockWorkflow = {
      id: `wf-${Date.now()}`, name: newName, description: newDesc, enabled: true,
      triggerType: "Manual", lastRun: "—", successRate: 0, avgLatency: 0, runs: [],
    };
    setWorkflows((prev) => [wf, ...prev]);
    setCreateOpen(false); setNewName(""); setNewDesc("");
    toast({ title: "Workflow created" });
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Workflows</h1>
          <p className="text-sm text-muted-foreground">Control automation pipelines, toggle and monitor run history</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px]">{workflows.filter((w) => w.enabled).length} active</Badge>
          <Button size="sm" onClick={() => setCreateOpen(true)} className="gap-1"><Plus className="h-3 w-3" /> Create Workflow</Button>
        </div>
      </div>

      <div className="space-y-3">
        {workflows.map((wf) => (
          <Collapsible key={wf.id} open={expanded === wf.id} onOpenChange={() => setExpanded(expanded === wf.id ? null : wf.id)}>
            <Card>
              <CardContent className="p-4">
                <CollapsibleTrigger className="w-full">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {expanded === wf.id ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                      <Activity className="h-4 w-4 text-primary" />
                      <div className="text-left">
                        <p className="text-sm font-semibold text-foreground">{wf.name}</p>
                        <p className="text-xs text-muted-foreground">{wf.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      <Badge variant="outline" className="text-[10px]">{wf.triggerType}</Badge>
                      <Badge variant="outline" className="text-[10px] font-mono">{wf.successRate}%</Badge>
                      <Badge variant="outline" className="text-[10px] font-mono">{wf.avgLatency}ms</Badge>
                      <Button variant="outline" size="sm" className="h-7 px-2 text-[10px]" onClick={() => runNow(wf.id)}>
                        <Play className="h-3 w-3 mr-1" /> Run
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px]" onClick={() => setRunsDrawer(wf)}>
                        View Runs
                      </Button>
                      <Switch checked={wf.enabled} onCheckedChange={() => toggleEnabled(wf.id)} />
                    </div>
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="space-y-1.5 mt-3 pt-3 border-t border-border/50">
                    {wf.runs.slice(0, 5).map((run) => {
                      const cfg = runStatusConfig[run.status] ?? runStatusConfig.running;
                      const RunIcon = cfg.icon;
                      return (
                        <div key={run.id} className="flex items-center justify-between text-xs rounded border border-border/50 p-2">
                          <div className="flex items-center gap-2">
                            <RunIcon className={`h-3.5 w-3.5 ${cfg.color}`} />
                            <span className="capitalize text-foreground">{run.status}</span>
                            {run.latencyMs > 0 && <span className="text-muted-foreground">{run.latencyMs}ms</span>}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">{new Date(run.createdAt).toLocaleString()}</span>
                            {run.status === "failed" && (
                              <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px]" onClick={() => retryRun(wf.id, run.id)}>
                                <RefreshCw className="h-3 w-3 mr-1" /> Retry
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CollapsibleContent>
              </CardContent>
            </Card>
          </Collapsible>
        ))}
      </div>

      {/* Runs Drawer */}
      <Sheet open={!!runsDrawer} onOpenChange={() => setRunsDrawer(null)}>
        <SheetContent className="w-[500px] sm:max-w-[500px]">
          <SheetHeader><SheetTitle>Runs: {runsDrawer?.name}</SheetTitle></SheetHeader>
          <div className="space-y-2 mt-4 max-h-[80vh] overflow-y-auto">
            {(runsDrawer?.runs ?? []).map((run) => {
              const cfg = runStatusConfig[run.status] ?? runStatusConfig.running;
              const RunIcon = cfg.icon;
              return (
                <div key={run.id} className="flex items-center justify-between text-xs rounded border border-border p-3">
                  <div className="flex items-center gap-2">
                    <RunIcon className={`h-3.5 w-3.5 ${cfg.color}`} />
                    <span className="capitalize text-foreground">{run.status}</span>
                    {run.latencyMs > 0 && <span className="text-muted-foreground font-mono">{run.latencyMs}ms</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{new Date(run.createdAt).toLocaleString()}</span>
                    {run.status === "failed" && runsDrawer && (
                      <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px]" onClick={() => retryRun(runsDrawer.id, run.id)}>
                        <RefreshCw className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
            {!runsDrawer?.runs.length && <p className="text-xs text-muted-foreground">No runs recorded</p>}
          </div>
        </SheetContent>
      </Sheet>

      {/* Create Workflow Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Create Workflow</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Workflow name" value={newName} onChange={(e) => setNewName(e.target.value)} />
            <Input placeholder="Description" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
