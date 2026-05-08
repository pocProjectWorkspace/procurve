import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Brain, Save, Zap } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  initialModelConfig, providerOptions, modelOptions,
  initialScoringWeights, initialComplianceToggles, featureUsage,
  type ModelConfig, type ScoringWeights, type ComplianceToggles,
} from "@/data/adminMock/aiSettings";

export default function AdminAISettings() {
  const [model, setModel] = useState<ModelConfig>({ ...initialModelConfig });
  const [weights, setWeights] = useState<ScoringWeights>({ ...initialScoringWeights });
  const [compliance, setCompliance] = useState<ComplianceToggles>({ ...initialComplianceToggles });

  function saveModel() { toast({ title: "Model config saved", description: `${model.provider} / ${model.model}` }); }
  function saveWeights() { toast({ title: "Scoring weights saved" }); }
  function saveCompliance() { toast({ title: "Compliance settings saved" }); }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">AI Settings</h1>
        <p className="text-sm text-muted-foreground">Configure AI model parameters, scoring weights, and compliance</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Model Config */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2"><Brain className="h-4 w-4 text-primary" /> Model Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Provider</label>
              <Select value={model.provider} onValueChange={(v) => setModel((p) => ({ ...p, provider: v, model: modelOptions[v]?.[0] ?? "" }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{providerOptions.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Model</label>
              <Select value={model.model} onValueChange={(v) => setModel((p) => ({ ...p, model: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{(modelOptions[model.provider] ?? []).map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Temperature: {model.temperature.toFixed(2)}</label>
              <Slider value={[model.temperature * 100]} min={0} max={100} step={5} onValueChange={([v]) => setModel((p) => ({ ...p, temperature: v / 100 }))} />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Max Tokens</label>
              <Input type="number" value={model.maxTokens} onChange={(e) => setModel((p) => ({ ...p, maxTokens: parseInt(e.target.value) || 4096 }))} />
            </div>
            <Button size="sm" className="gap-1" onClick={saveModel}><Save className="h-3 w-3" /> Save Model Config</Button>
          </CardContent>
        </Card>

        {/* Scoring Weights */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2"><Zap className="h-4 w-4 text-accent" /> Scoring Weights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {(Object.keys(weights) as (keyof ScoringWeights)[]).map((k) => (
              <div key={k}>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-muted-foreground capitalize">{k}</label>
                  <span className="text-xs font-mono text-foreground">{weights[k]}%</span>
                </div>
                <Slider value={[weights[k]]} min={0} max={100} step={5} onValueChange={([v]) => setWeights((p) => ({ ...p, [k]: v }))} />
              </div>
            ))}
            <p className="text-[10px] text-muted-foreground">Total: {Object.values(weights).reduce((a, b) => a + b, 0)}% (should equal 100)</p>
            <Button size="sm" className="gap-1" onClick={saveWeights}><Save className="h-3 w-3" /> Save Weights</Button>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Toggles */}
      <Card>
        <CardHeader><CardTitle className="text-sm">Bias & Compliance</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Bias Shield Enabled</label>
              <Switch checked={compliance.biasShieldEnabled} onCheckedChange={(v) => setCompliance((p) => ({ ...p, biasShieldEnabled: v }))} />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">PII Masking</label>
              <Switch checked={compliance.piiMaskingEnabled} onCheckedChange={(v) => setCompliance((p) => ({ ...p, piiMaskingEnabled: v }))} />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Auto-Redact PII</label>
              <Switch checked={compliance.autoRedactPII} onCheckedChange={(v) => setCompliance((p) => ({ ...p, autoRedactPII: v }))} />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Audit AI Decisions</label>
              <Switch checked={compliance.auditAIDecisions} onCheckedChange={(v) => setCompliance((p) => ({ ...p, auditAIDecisions: v }))} />
            </div>
            <div className="col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-muted-foreground">Fairness Threshold</label>
                <span className="text-xs font-mono text-foreground">{compliance.fairnessThreshold}%</span>
              </div>
              <Slider value={[compliance.fairnessThreshold]} min={50} max={100} step={5} onValueChange={([v]) => setCompliance((p) => ({ ...p, fairnessThreshold: v }))} />
            </div>
          </div>
          <Button size="sm" className="gap-1 mt-4" onClick={saveCompliance}><Save className="h-3 w-3" /> Save Compliance</Button>
        </CardContent>
      </Card>

      {/* AI Feature Usage */}
      <Card>
        <CardHeader><CardTitle className="text-sm">AI Feature Usage</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                <TableHead className="text-right">Calls</TableHead>
                <TableHead className="text-right">Tokens</TableHead>
                <TableHead className="text-right">Cost (USD)</TableHead>
                <TableHead className="text-right">Avg Latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {featureUsage.map((f) => (
                <TableRow key={f.feature}>
                  <TableCell className="font-medium">{f.feature}</TableCell>
                  <TableCell className="text-right font-mono">{f.calls.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono">{f.tokens.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono">${f.cost.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="text-[10px] font-mono">{f.avgLatency}ms</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  );
}
