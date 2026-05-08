export interface MockProvider {
  id: string;
  name: string;
  provider_type: "cloud_api" | "twilio";
  is_primary: boolean;
  is_active: boolean;
  config: Record<string, string>;
  created_at: string;
}

export interface MockWhatsAppMessage {
  id: string;
  provider_name: string;
  direction: "outbound" | "inbound";
  phone_e164: string;
  candidate_name: string;
  message_body: string;
  template_name: string | null;
  status: "queued" | "sent" | "delivered" | "read" | "failed";
  created_at: string;
  sent_at: string | null;
  delivered_at: string | null;
  read_at: string | null;
  error_message: string | null;
}

export interface MockTemplate {
  id: string;
  name: string;
  language: string;
  category: "utility" | "marketing" | "authentication";
  body_text: string;
  header_text: string | null;
  footer_text: string | null;
  variables: string[];
  status: "draft" | "pending" | "approved" | "rejected";
  created_at: string;
}

export const initialProviders: MockProvider[] = [
  {
    id: "prov-1",
    name: "Meta Cloud API (Production)",
    provider_type: "cloud_api",
    is_primary: true,
    is_active: true,
    config: { phone_number_id: "1234567890", business_id: "BIZ-001", access_token: "••••••••" },
    created_at: "2025-12-01T10:00:00Z",
  },
  {
    id: "prov-2",
    name: "Twilio Sandbox",
    provider_type: "twilio",
    is_primary: false,
    is_active: false,
    config: { account_sid: "AC••••", from_number: "+14155238886" },
    created_at: "2025-11-20T08:00:00Z",
  },
];

const names = [
  "Amira Hassan", "David Chen", "Fatima Ali", "Raj Patel", "Sara Johnson",
  "Omar Ibrahim", "Leila Khan", "James Wilson", "Nour Ahmed", "Priya Sharma",
  "Carlos Mendez", "Yuki Tanaka", "Aisha Mohammed", "Tom Baker", "Meera Reddy",
];

const templateNames = [
  "interview_confirmation", "document_request", "offer_update",
  "application_received", "schedule_reminder", null, null, null,
];

const statuses: MockWhatsAppMessage["status"][] = ["sent", "delivered", "read", "failed", "queued"];

export const initialMessages: MockWhatsAppMessage[] = Array.from({ length: 80 }, (_, i) => {
  const status = statuses[i % statuses.length];
  const dir: "outbound" | "inbound" = i % 5 === 0 ? "inbound" : "outbound";
  const createdAt = new Date(Date.now() - i * 3600_000 * 2);
  return {
    id: `msg-${i + 1}`,
    provider_name: i % 3 === 0 ? "Twilio Sandbox" : "Meta Cloud API",
    direction: dir,
    phone_e164: `+9715${String(50000000 + i * 1234).slice(0, 8)}`,
    candidate_name: names[i % names.length],
    message_body: dir === "inbound"
      ? ["Thanks for the update!", "When is my interview?", "I have attached my documents", "Can you resend the link?", "I accept the offer"][i % 5]
      : [`Hi ${names[i % names.length]}, your interview is confirmed for tomorrow at 10 AM.`,
         `Please upload your passport copy at your earliest convenience.`,
         `Your application for Senior Engineer has been received.`,
         `Reminder: Your HR round is scheduled for 3 PM today.`,
         `Congratulations! Your offer letter is ready for review.`][i % 5],
    template_name: dir === "outbound" ? templateNames[i % templateNames.length] : null,
    status,
    created_at: createdAt.toISOString(),
    sent_at: status !== "queued" ? createdAt.toISOString() : null,
    delivered_at: ["delivered", "read"].includes(status) ? new Date(createdAt.getTime() + 5000).toISOString() : null,
    read_at: status === "read" ? new Date(createdAt.getTime() + 30000).toISOString() : null,
    error_message: status === "failed" ? "Number not registered on WhatsApp" : null,
  };
});

export const initialTemplates: MockTemplate[] = [
  {
    id: "tpl-1", name: "interview_confirmation", language: "en", category: "utility",
    body_text: "Hi {{candidate_name}}, your {{round_name}} interview is confirmed for {{date}} at {{time}}. Meeting link: {{link}}",
    header_text: "Interview Confirmed ✅", footer_text: "HireOps AI Recruitment",
    variables: ["candidate_name", "round_name", "date", "time", "link"],
    status: "approved", created_at: "2025-11-01T10:00:00Z",
  },
  {
    id: "tpl-2", name: "document_request", language: "en", category: "utility",
    body_text: "Hi {{candidate_name}}, we need the following documents: {{doc_list}}. Please upload via your candidate portal.",
    header_text: "Document Required 📄", footer_text: "HireOps AI Recruitment",
    variables: ["candidate_name", "doc_list"],
    status: "approved", created_at: "2025-11-05T10:00:00Z",
  },
  {
    id: "tpl-3", name: "offer_update", language: "en", category: "utility",
    body_text: "Hi {{candidate_name}}, your offer for the {{position}} role has been updated. Please check your portal for details.",
    header_text: "Offer Update 🎉", footer_text: "HireOps AI Recruitment",
    variables: ["candidate_name", "position"],
    status: "approved", created_at: "2025-11-10T10:00:00Z",
  },
  {
    id: "tpl-4", name: "application_received", language: "en", category: "utility",
    body_text: "Hi {{candidate_name}}, we've received your application for {{position}}. Our team will review and get back to you within {{days}} business days.",
    header_text: "Application Received", footer_text: "HireOps AI Recruitment",
    variables: ["candidate_name", "position", "days"],
    status: "approved", created_at: "2025-11-15T10:00:00Z",
  },
  {
    id: "tpl-5", name: "schedule_reminder", language: "en", category: "utility",
    body_text: "Reminder: {{candidate_name}}, your {{event_type}} is in {{hours}} hours. Please be prepared.",
    header_text: "Reminder ⏰", footer_text: null,
    variables: ["candidate_name", "event_type", "hours"],
    status: "pending", created_at: "2025-12-01T10:00:00Z",
  },
  {
    id: "tpl-6", name: "welcome_onboard", language: "en", category: "marketing",
    body_text: "Welcome to {{company_name}}, {{candidate_name}}! We're excited to have you join us on {{join_date}}.",
    header_text: "Welcome! 🎊", footer_text: "HR Department",
    variables: ["company_name", "candidate_name", "join_date"],
    status: "draft", created_at: "2025-12-10T10:00:00Z",
  },
  {
    id: "tpl-7", name: "otp_verification", language: "en", category: "authentication",
    body_text: "Your verification code is {{otp_code}}. This code expires in 5 minutes.",
    header_text: null, footer_text: null,
    variables: ["otp_code"],
    status: "approved", created_at: "2025-10-20T10:00:00Z",
  },
  {
    id: "tpl-8", name: "rejection_notice", language: "en", category: "utility",
    body_text: "Hi {{candidate_name}}, thank you for your interest in {{position}}. After careful consideration, we've decided to move forward with other candidates.",
    header_text: null, footer_text: "HireOps AI Recruitment",
    variables: ["candidate_name", "position"],
    status: "rejected", created_at: "2025-12-05T10:00:00Z",
  },
];
