import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Eye, Clock, FileText, AlertTriangle } from "lucide-react";
import { complianceData, riskFlags } from "@/data/hrHeadMockData";
import { Label } from "@/components/ui/label";

export default function HRHeadGovernance() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Policy & Governance</h1>
        <p className="text-sm text-muted-foreground">Compliance settings, bias shield, and data retention</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Bias Shield */}
        <div className="rounded-xl border border-border bg-card shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-accent" />
            <h3 className="text-sm font-semibold text-foreground">Bias Shield</h3>
            <Badge className={complianceData.biasShieldStatus ? "bg-accent/10 text-accent text-[10px] ml-auto" : "bg-destructive/10 text-destructive text-[10px] ml-auto"}>
              {complianceData.biasShieldStatus ? "ACTIVE" : "INACTIVE"}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">When active, candidate names, photos, gender, and age are anonymized during screening.</p>
          <div className="space-y-3">
            {[
              { label: "Hide candidate name", enabled: true },
              { label: "Hide photo/avatar", enabled: true },
              { label: "Hide gender", enabled: true },
              { label: "Hide age/DOB", enabled: true },
              { label: "Hide university name", enabled: false },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <Label className="text-xs text-foreground">{item.label}</Label>
                <Switch defaultChecked={item.enabled} />
              </div>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground italic">Changes require Admin approval to take effect.</p>
        </div>

        {/* Data Retention */}
        <div className="rounded-xl border border-border bg-card shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" />
            <h3 className="text-sm font-semibold text-foreground">Data Retention</h3>
          </div>
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Transcript Retention Period</Label>
              <Select defaultValue={String(complianceData.transcriptRetentionMonths)}>
                <SelectTrigger className="h-9 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 months</SelectItem>
                  <SelectItem value="6">6 months</SelectItem>
                  <SelectItem value="12">12 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Psychometric Analysis</Label>
              <Switch defaultChecked={complianceData.psychometricEnabled} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Consent Compliance</span>
              <span className="text-sm font-bold text-accent">{complianceData.consentCompliance}%</span>
            </div>
          </div>
        </div>

        {/* Shareable Summary Policy */}
        <div className="rounded-xl border border-border bg-card shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-accent" />
            <h3 className="text-sm font-semibold text-foreground">Shareable Feedback Policy</h3>
          </div>
          <p className="text-xs text-muted-foreground">{complianceData.shareableSummaryPolicy}</p>
          <div className="space-y-2">
            {[
              { label: "Share interview summary", enabled: true },
              { label: "Share skill scores", enabled: false },
              { label: "Share interviewer names", enabled: false },
              { label: "Share overall recommendation", enabled: true },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <Label className="text-xs text-foreground">{item.label}</Label>
                <Switch defaultChecked={item.enabled} />
              </div>
            ))}
          </div>
        </div>

        {/* Risk Flags */}
        <div className="rounded-xl border border-border bg-card shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-foreground">Active Risk Flags</h3>
          </div>
          <div className="space-y-3">
            {riskFlags.map((rf, i) => (
              <div key={i} className="rounded-lg border border-border p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-foreground">{rf.reqId}</span>
                  <Badge className={`text-[10px] ${rf.severity === "high" ? "bg-destructive/10 text-destructive" : "bg-amber-500/10 text-amber-600"}`}>
                    {rf.severity}
                  </Badge>
                </div>
                <p className="text-[10px] text-muted-foreground">{rf.message}</p>
                <span className="text-[9px] text-muted-foreground capitalize">{rf.type.replace("_", " ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="outline" size="sm" className="text-xs">
          <FileText className="h-3 w-3 mr-1" /> Recommend Changes to Admin
        </Button>
      </div>
    </motion.div>
  );
}
