import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Globe, Mail, Clock, BarChart3, Plus, Trash2, Save, Settings
} from "lucide-react";

interface JobPortal {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
}

export default function AdminSystemSetup() {
  // Job Portals
  const [portals, setPortals] = useState<JobPortal[]>([
    { id: "1", name: "LinkedIn", url: "https://linkedin.com", enabled: true },
    { id: "2", name: "Indeed", url: "https://indeed.com", enabled: true },
    { id: "3", name: "Naukri", url: "https://naukri.com", enabled: false },
  ]);
  const [newPortalName, setNewPortalName] = useState("");
  const [newPortalUrl, setNewPortalUrl] = useState("");

  // Email alerts
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [emailRecipients, setEmailRecipients] = useState("admin@company.com, hr@company.com");
  const [alertTypes, setAlertTypes] = useState({
    workflow_failure: true,
    approval_pending: true,
    candidate_drop: false,
    bias_alert: true,
  });

  // Delay escalation
  const [escalationDays, setEscalationDays] = useState("3");
  const [escalationRecipient, setEscalationRecipient] = useState("hr-head@company.com");
  const [escalationSeverity, setEscalationSeverity] = useState("high");

  // Analytics
  const [widgetToggles, setWidgetToggles] = useState({
    pipeline_funnel: true,
    ai_insights: true,
    candidate_snapshot: true,
    risk_flags: true,
  });
  const [refreshInterval, setRefreshInterval] = useState("30");

  const addPortal = () => {
    if (!newPortalName || !newPortalUrl) return;
    setPortals([...portals, { id: Date.now().toString(), name: newPortalName, url: newPortalUrl, enabled: true }]);
    setNewPortalName("");
    setNewPortalUrl("");
    toast.success("Portal added");
  };

  const removePortal = (id: string) => {
    setPortals(portals.filter(p => p.id !== id));
    toast.success("Portal removed");
  };

  const saveSettings = () => toast.success("Settings saved successfully");

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Settings className="h-5 w-5 text-accent" /> System Setup
        </h1>
        <p className="text-sm text-muted-foreground">Configure system-wide settings and integrations</p>
      </div>

      <Tabs defaultValue="portals">
        <TabsList>
          <TabsTrigger value="portals"><Globe className="h-3 w-3 mr-1" /> Job Portals</TabsTrigger>
          <TabsTrigger value="email"><Mail className="h-3 w-3 mr-1" /> Email Alerts</TabsTrigger>
          <TabsTrigger value="escalation"><Clock className="h-3 w-3 mr-1" /> Escalation Rules</TabsTrigger>
          <TabsTrigger value="analytics"><BarChart3 className="h-3 w-3 mr-1" /> Analytics & Widgets</TabsTrigger>
        </TabsList>

        {/* Job Portals */}
        <TabsContent value="portals" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">AI Profile Sourcing Portals</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {portals.map(p => (
                <div key={p.id} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                  <Switch checked={p.enabled} onCheckedChange={(v) => setPortals(portals.map(x => x.id === p.id ? { ...x, enabled: v } : x))} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.url}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removePortal(p.id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                </div>
              ))}
              <div className="flex gap-2 mt-3">
                <Input placeholder="Portal name" value={newPortalName} onChange={e => setNewPortalName(e.target.value)} className="flex-1" />
                <Input placeholder="URL" value={newPortalUrl} onChange={e => setNewPortalUrl(e.target.value)} className="flex-1" />
                <Button onClick={addPortal} size="sm"><Plus className="h-3 w-3 mr-1" /> Add</Button>
              </div>
              <Button onClick={saveSettings} className="bg-accent text-accent-foreground mt-3"><Save className="h-3 w-3 mr-1" /> Save</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Alerts */}
        <TabsContent value="email" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Email Alert Configuration</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Switch checked={emailEnabled} onCheckedChange={setEmailEnabled} />
                <Label>Enable email alerts</Label>
              </div>
              <div>
                <Label className="text-xs">Recipients (comma-separated)</Label>
                <Input value={emailRecipients} onChange={e => setEmailRecipients(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Alert Types</Label>
                {Object.entries(alertTypes).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-2">
                    <Switch checked={val} onCheckedChange={v => setAlertTypes({ ...alertTypes, [key]: v })} />
                    <span className="text-sm text-foreground capitalize">{key.replace(/_/g, " ")}</span>
                  </div>
                ))}
              </div>
              <Button onClick={saveSettings} className="bg-accent text-accent-foreground"><Save className="h-3 w-3 mr-1" /> Save</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Escalation */}
        <TabsContent value="escalation" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Delay Escalation Rule</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs">Days threshold before escalation</Label>
                <Input type="number" value={escalationDays} onChange={e => setEscalationDays(e.target.value)} />
              </div>
              <div>
                <Label className="text-xs">Escalation recipient</Label>
                <Input value={escalationRecipient} onChange={e => setEscalationRecipient(e.target.value)} />
              </div>
              <div>
                <Label className="text-xs">Severity</Label>
                <Select value={escalationSeverity} onValueChange={setEscalationSeverity}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={saveSettings} className="bg-accent text-accent-foreground"><Save className="h-3 w-3 mr-1" /> Save</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Dashboard Widgets & Analytics</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs">Widget Visibility</Label>
                {Object.entries(widgetToggles).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-2">
                    <Switch checked={val} onCheckedChange={v => setWidgetToggles({ ...widgetToggles, [key]: v })} />
                    <span className="text-sm text-foreground capitalize">{key.replace(/_/g, " ")}</span>
                  </div>
                ))}
              </div>
              <div>
                <Label className="text-xs">Auto-refresh interval (seconds)</Label>
                <Input type="number" value={refreshInterval} onChange={e => setRefreshInterval(e.target.value)} />
              </div>
              <Button onClick={saveSettings} className="bg-accent text-accent-foreground"><Save className="h-3 w-3 mr-1" /> Save</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
