const actors = [
  "Sarah Khan", "Arjun Mehta", "Fatima Al-Rashid", "System", "Wei Chen",
  "Priya Sharma", "James O'Brien", "Omar Farooq", "Aisha Patel", "Admin Bot",
];
const actions = [
  "role_change", "create", "update", "approve", "reject", "delete",
  "setting_update", "workflow_enable", "workflow_disable", "export",
  "bias_rule_update", "login", "logout", "password_reset", "compliance_update",
  "integration_check", "threshold_update", "user_deactivate", "offer_sent", "stage_change",
];
const entities = [
  "user", "requisition", "candidate", "workflow", "setting", "integration",
  "bias_rule", "audit_log", "offer", "interview",
];
const severities = ["info", "info", "info", "warn", "warn", "critical"] as const;

function randDate(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysAgo));
  d.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
  return d.toISOString();
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entity: string;
  entityId: string;
  severity: "info" | "warn" | "critical";
  details: string;
  oldValue: string | null;
  newValue: string | null;
}

export const auditLogs: AuditEntry[] = Array.from({ length: 200 }, (_, i) => {
  const action = actions[i % actions.length];
  const entity = entities[i % entities.length];
  return {
    id: `aud-${String(i + 1).padStart(4, "0")}`,
    timestamp: randDate(30),
    actor: actors[i % actors.length],
    action,
    entity,
    entityId: `${entity.slice(0, 3)}-${String(1000 + i).slice(1)}`,
    severity: severities[i % severities.length],
    details: `${action.replace(/_/g, " ")} on ${entity} #${i + 1}`,
    oldValue: i % 3 === 0 ? JSON.stringify({ status: "draft" }) : null,
    newValue: i % 3 === 0 ? JSON.stringify({ status: "active" }) : null,
  };
}).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
