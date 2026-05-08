export interface MockIntegration {
  id: string;
  name: string;
  icon: string;
  status: "Connected" | "Disconnected" | "Warning";
  lastChecked: string;
  healthPct: number;
  description: string;
  config: Record<string, string>;
}

function hoursAgo(h: number) {
  const d = new Date();
  d.setHours(d.getHours() - h);
  return d.toISOString();
}

export const initialIntegrations: MockIntegration[] = [
  { id: "int1", name: "Supabase", icon: "🟢", status: "Connected", lastChecked: hoursAgo(0.5), healthPct: 100, description: "Primary database & auth provider", config: { region: "us-east-1", plan: "Pro", version: "15.4" } },
  { id: "int2", name: "Email (SMTP)", icon: "📧", status: "Connected", lastChecked: hoursAgo(1), healthPct: 99, description: "Transactional email via SendGrid", config: { host: "smtp.sendgrid.net", port: "587", from: "noreply@hireops.ai" } },
  { id: "int3", name: "WhatsApp", icon: "💬", status: "Warning", lastChecked: hoursAgo(2), healthPct: 72, description: "WhatsApp Business API for notifications", config: { provider: "Twilio", number: "+971-55-XXX-XXXX" } },
  { id: "int4", name: "Calendar", icon: "📅", status: "Connected", lastChecked: hoursAgo(0.2), healthPct: 98, description: "Google Calendar integration for scheduling", config: { provider: "Google", syncInterval: "5min" } },
  { id: "int5", name: "Storage", icon: "📦", status: "Connected", lastChecked: hoursAgo(1), healthPct: 100, description: "Cloud storage for resumes and documents", config: { provider: "Supabase Storage", bucket: "documents", maxSizeMB: "25" } },
  { id: "int6", name: "Voice Agent", icon: "🎙️", status: "Disconnected", lastChecked: hoursAgo(48), healthPct: 0, description: "AI voice agent for phone screening", config: { provider: "Not configured", model: "—" } },
  { id: "int7", name: "ATS", icon: "🔗", status: "Connected", lastChecked: hoursAgo(3), healthPct: 95, description: "External ATS bi-directional sync", config: { provider: "Greenhouse", syncMode: "Bi-directional", lastSync: "2 hours ago" } },
  { id: "int8", name: "Webhooks", icon: "🔔", status: "Connected", lastChecked: hoursAgo(0.1), healthPct: 100, description: "Outgoing webhooks for event notifications", config: { endpoints: "3 active", format: "JSON", retryPolicy: "3x exponential" } },
];
