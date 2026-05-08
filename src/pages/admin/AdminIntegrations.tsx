import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Globe, RefreshCw, CheckCircle2, AlertTriangle, XCircle, Loader2, Settings } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { initialIntegrations, type MockIntegration } from "@/data/adminMock/integrations";

const statusIcon: Record<string, any> = {
  Connected: CheckCircle2,
  Warning: AlertTriangle,
  Disconnected: XCircle,
};
const statusColor: Record<string, string> = {
  Connected: "text-green-500",
  Warning: "text-amber-500",
  Disconnected: "text-destructive",
};
const statusBadge: Record<string, string> = {
  Connected: "bg-green-500/10 text-green-600",
  Warning: "bg-amber-500/10 text-amber-600",
  Disconnected: "bg-destructive/10 text-destructive",
};

export default function AdminIntegrations() {
  const [integrations, setIntegrations] = useState<MockIntegration[]>(initialIntegrations);
  const [testing, setTesting] = useState<string | null>(null);
  const [configModal, setConfigModal] = useState<MockIntegration | null>(null);

  function toggleConnection(id: string) {
    setIntegrations((prev) => prev.map((i) =>
      i.id === id ? { ...i, status: i.status === "Connected" ? "Disconnected" : "Connected", healthPct: i.status === "Connected" ? 0 : 100 } : i
    ));
    toast({ title: "Connection updated" });
  }

  function testConnection(id: string) {
    setTesting(id);
    setTimeout(() => {
      const pass = Math.random() > 0.2;
      setIntegrations((prev) => prev.map((i) =>
        i.id === id ? { ...i, lastChecked: new Date().toISOString(), status: pass ? "Connected" : "Warning", healthPct: pass ? 100 : 72 } : i
      ));
      setTesting(null);
      toast({ title: pass ? "Connection healthy ✓" : "Connection degraded", variant: pass ? "default" : "destructive" });
    }, 1500);
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Integrations</h1>
        <p className="text-sm text-muted-foreground">Monitor connected services and their health</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {integrations.map((intg) => {
          const StatusIcon = statusIcon[intg.status] ?? Globe;
          return (
            <Card key={intg.id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{intg.icon}</span>
                    <h3 className="text-sm font-semibold text-foreground">{intg.name}</h3>
                  </div>
                  <Badge className={`text-[10px] ${statusBadge[intg.status]}`}>
                    <StatusIcon className={`h-3 w-3 mr-1 ${statusColor[intg.status]}`} />
                    {intg.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{intg.description}</p>

                {/* Health bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-muted-foreground">Health</span>
                    <span className="font-mono text-foreground">{intg.healthPct}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${intg.healthPct >= 90 ? "bg-green-500" : intg.healthPct >= 50 ? "bg-amber-500" : "bg-destructive"}`}
                      style={{ width: `${intg.healthPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    Last checked: {new Date(intg.lastChecked).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px]" onClick={() => setConfigModal(intg)}>
                      <Settings className="h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm" className="h-7 px-2 text-[10px] gap-1" onClick={() => testConnection(intg.id)} disabled={testing === intg.id}>
                      {testing === intg.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />} Test
                    </Button>
                    <Switch checked={intg.status === "Connected" || intg.status === "Warning"} onCheckedChange={() => toggleConnection(intg.id)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Config Modal */}
      <Dialog open={!!configModal} onOpenChange={() => setConfigModal(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Configure: {configModal?.name}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            {configModal && Object.entries(configModal.config).map(([k, v]) => (
              <div key={k}>
                <label className="text-xs font-medium text-muted-foreground capitalize">{k.replace(/([A-Z])/g, " $1")}</label>
                <Input value={v} readOnly className="text-sm" />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfigModal(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
