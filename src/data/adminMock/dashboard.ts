export const dashboardStats = {
  openRequisitions: 18,
  activeUsers: 42,
  activeWorkflows: 7,
  auditEvents7d: 268,
};

export const initialTasks = [
  { id: "t1", title: "Review JD for Senior Frontend Engineer", priority: "high", done: false },
  { id: "t2", title: "Approve req-2024-089 budget increase", priority: "high", done: false },
  { id: "t3", title: "Verify SMTP integration health", priority: "medium", done: false },
  { id: "t4", title: "Update bias threshold for gender parity", priority: "medium", done: false },
  { id: "t5", title: "Deactivate stale recruiter accounts", priority: "low", done: false },
  { id: "t6", title: "Export Q4 audit logs for compliance", priority: "high", done: false },
  { id: "t7", title: "Schedule panel calibration session", priority: "medium", done: false },
  { id: "t8", title: "Review AI scoring weights for DevOps role", priority: "low", done: false },
];

export const initialNotifications = [
  { id: "n1", title: "Workflow Failed", message: "CV Parser pipeline failed — 3 retries exhausted", severity: "critical" as const, read: false },
  { id: "n2", title: "New User Signup", message: "priya.sharma@company.com registered as recruiter", severity: "info" as const, read: false },
  { id: "n3", title: "Bias Alert", message: "Gender skew detected in DevOps shortlist (72% male)", severity: "warn" as const, read: false },
  { id: "n4", title: "Integration Down", message: "WhatsApp API returning 503 — degraded", severity: "critical" as const, read: false },
  { id: "n5", title: "Compliance Reminder", message: "Data retention policy expires in 14 days — renew", severity: "warn" as const, read: false },
  { id: "n6", title: "Offer Accepted", message: "Candidate Arjun Mehta accepted offer for Sr. Backend Eng", severity: "info" as const, read: true },
  { id: "n7", title: "Approval Pending", message: "Req-2024-091 awaiting HR Head approval since 3 days", severity: "warn" as const, read: false },
  { id: "n8", title: "Password Reset", message: "Admin user sarah.k@company.com requested password reset", severity: "info" as const, read: true },
  { id: "n9", title: "Model Update", message: "GPT-4.1 model config updated by system admin", severity: "info" as const, read: false },
  { id: "n10", title: "Audit Export", message: "Audit log export completed — 1,240 records", severity: "info" as const, read: true },
];

export const pipelineCandidates = [
  { id: "c1", name: "Arjun Mehta", role: "Sr. Backend Engineer", stage: "Offer", score: 92 },
  { id: "c2", name: "Fatima Al-Rashid", role: "Product Manager", stage: "Interview 2", score: 88 },
  { id: "c3", name: "Wei Chen", role: "Data Scientist", stage: "Screened", score: 85 },
  { id: "c4", name: "Priya Sharma", role: "Frontend Developer", stage: "Interview 1", score: 81 },
  { id: "c5", name: "James O'Brien", role: "DevOps Engineer", stage: "Applied", score: 78 },
  { id: "c6", name: "Aisha Patel", role: "UX Designer", stage: "Interview 2", score: 90 },
  { id: "c7", name: "Carlos Mendez", role: "QA Lead", stage: "Screened", score: 76 },
  { id: "c8", name: "Lina Johansson", role: "ML Engineer", stage: "Interview 1", score: 84 },
  { id: "c9", name: "Ravi Kumar", role: "Sr. Backend Engineer", stage: "Rejected", score: 62 },
  { id: "c10", name: "Sophie Martin", role: "Product Manager", stage: "Applied", score: 71 },
];
