export interface OwnerRequisition {
  id: string;
  reqId: string;
  roleTitle: string;
  department: string;
  org: string;
  location: string;
  employmentType: string;
  experienceLevel: string;
  budgetMin: number;
  budgetMax: number;
  budgetCurrency: string;
  priority: "low" | "medium" | "high";
  status: "draft" | "ready_for_approval" | "pending_approval" | "approved" | "rejected" | "live" | "interviewing" | "offer_stage" | "closed";
  targetJoinDate: string;
  createdAt: string;
  updatedAt: string;
  candidateCount: number;
  skillsComplete: boolean;
  panelComplete: boolean;
  budgetSet: boolean;
  jdGenerated: boolean;
  psychComplete: boolean;
  healthScore: number;
  difficulty: "Low" | "Medium" | "High";
  submittedAt?: string;
}

export interface OwnerAlert {
  id: string;
  reqId: string;
  roleTitle: string;
  type: "approval_pending" | "panel_missing" | "weights_incomplete" | "budget_missing" | "rejected" | "ready_to_submit";
  message: string;
}

export const ownerRequisitions: OwnerRequisition[] = [
  { id: "req-1", reqId: "REQ-2025-001", roleTitle: "Senior React Developer", department: "Engineering", org: "Technology", location: "Dubai", employmentType: "full_time", experienceLevel: "senior", budgetMin: 25000, budgetMax: 35000, budgetCurrency: "AED", priority: "high", status: "live", targetJoinDate: "2025-04-01", createdAt: "2025-01-10", updatedAt: "2025-02-15", candidateCount: 12, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 95, difficulty: "Medium" },
  { id: "req-2", reqId: "REQ-2025-002", roleTitle: "Product Manager", department: "Product", org: "Technology", location: "Abu Dhabi", employmentType: "full_time", experienceLevel: "mid", budgetMin: 20000, budgetMax: 30000, budgetCurrency: "AED", priority: "high", status: "pending_approval", targetJoinDate: "2025-05-01", createdAt: "2025-02-01", updatedAt: "2025-02-18", candidateCount: 0, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 92, difficulty: "Low", submittedAt: "2025-02-16" },
  { id: "req-3", reqId: "REQ-2025-003", roleTitle: "DevOps Engineer", department: "Engineering", org: "Technology", location: "Remote", employmentType: "full_time", experienceLevel: "senior", budgetMin: 28000, budgetMax: 40000, budgetCurrency: "AED", priority: "medium", status: "approved", targetJoinDate: "2025-04-15", createdAt: "2025-01-20", updatedAt: "2025-02-14", candidateCount: 8, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 98, difficulty: "High" },
  { id: "req-4", reqId: "REQ-2025-004", roleTitle: "UX Designer", department: "Product", org: "Corporate Services", location: "Dubai", employmentType: "full_time", experienceLevel: "mid", budgetMin: 15000, budgetMax: 22000, budgetCurrency: "AED", priority: "medium", status: "draft", targetJoinDate: "2025-06-01", createdAt: "2025-02-10", updatedAt: "2025-02-17", candidateCount: 0, skillsComplete: false, panelComplete: false, budgetSet: true, jdGenerated: true, psychComplete: false, healthScore: 45, difficulty: "Medium" },
  { id: "req-5", reqId: "REQ-2025-005", roleTitle: "Data Scientist", department: "Data & Analytics", org: "Technology", location: "Dubai", employmentType: "full_time", experienceLevel: "senior", budgetMin: 30000, budgetMax: 45000, budgetCurrency: "AED", priority: "high", status: "interviewing", targetJoinDate: "2025-03-15", createdAt: "2024-12-15", updatedAt: "2025-02-18", candidateCount: 5, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 100, difficulty: "High" },
  { id: "req-6", reqId: "REQ-2025-006", roleTitle: "QA Automation Lead", department: "Engineering", org: "Technology", location: "Abu Dhabi", employmentType: "contract", experienceLevel: "lead", budgetMin: 0, budgetMax: 0, budgetCurrency: "AED", priority: "low", status: "draft", targetJoinDate: "2025-07-01", createdAt: "2025-02-12", updatedAt: "2025-02-12", candidateCount: 0, skillsComplete: false, panelComplete: false, budgetSet: false, jdGenerated: false, psychComplete: false, healthScore: 12, difficulty: "Medium" },
  { id: "req-7", reqId: "REQ-2025-007", roleTitle: "Marketing Manager", department: "Sales", org: "Sales & Marketing", location: "Dubai", employmentType: "full_time", experienceLevel: "mid", budgetMin: 18000, budgetMax: 25000, budgetCurrency: "AED", priority: "medium", status: "rejected", targetJoinDate: "2025-05-15", createdAt: "2025-01-25", updatedAt: "2025-02-16", candidateCount: 0, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 88, difficulty: "Low", submittedAt: "2025-02-01" },
  { id: "req-8", reqId: "REQ-2025-008", roleTitle: "Backend Engineer (Node.js)", department: "Engineering", org: "Technology", location: "Remote", employmentType: "full_time", experienceLevel: "mid", budgetMin: 20000, budgetMax: 30000, budgetCurrency: "AED", priority: "high", status: "offer_stage", targetJoinDate: "2025-03-01", createdAt: "2024-11-20", updatedAt: "2025-02-18", candidateCount: 3, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 100, difficulty: "Medium" },
  { id: "req-9", reqId: "REQ-2025-009", roleTitle: "HR Business Partner", department: "HR", org: "Corporate Services", location: "Dubai", employmentType: "full_time", experienceLevel: "senior", budgetMin: 22000, budgetMax: 28000, budgetCurrency: "AED", priority: "medium", status: "ready_for_approval", targetJoinDate: "2025-06-01", createdAt: "2025-02-05", updatedAt: "2025-02-18", candidateCount: 0, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 90, difficulty: "Low" },
  { id: "req-10", reqId: "REQ-2025-010", roleTitle: "iOS Developer", department: "Engineering", org: "Technology", location: "Dubai", employmentType: "full_time", experienceLevel: "mid", budgetMin: 20000, budgetMax: 28000, budgetCurrency: "AED", priority: "high", status: "live", targetJoinDate: "2025-04-01", createdAt: "2025-01-05", updatedAt: "2025-02-17", candidateCount: 7, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 96, difficulty: "Medium" },
  { id: "req-11", reqId: "REQ-2025-011", roleTitle: "Finance Analyst", department: "Finance", org: "Corporate Services", location: "Abu Dhabi", employmentType: "full_time", experienceLevel: "mid", budgetMin: 16000, budgetMax: 24000, budgetCurrency: "AED", priority: "low", status: "pending_approval", targetJoinDate: "2025-07-01", createdAt: "2025-02-10", updatedAt: "2025-02-19", candidateCount: 0, skillsComplete: true, panelComplete: true, budgetSet: true, jdGenerated: true, psychComplete: true, healthScore: 85, difficulty: "Low", submittedAt: "2025-02-17" },
  { id: "req-12", reqId: "REQ-2025-012", roleTitle: "Customer Success Lead", department: "Customer Success", org: "Sales & Marketing", location: "Dubai", employmentType: "full_time", experienceLevel: "senior", budgetMin: 24000, budgetMax: 32000, budgetCurrency: "AED", priority: "medium", status: "draft", targetJoinDate: "2025-06-15", createdAt: "2025-02-18", updatedAt: "2025-02-18", candidateCount: 0, skillsComplete: false, panelComplete: false, budgetSet: true, jdGenerated: false, psychComplete: false, healthScore: 25, difficulty: "Medium" },
];

export const ownerAlerts: OwnerAlert[] = [
  { id: "a1", reqId: "REQ-2025-002", roleTitle: "Product Manager", type: "approval_pending", message: "Waiting for HR Head approval since 3 days" },
  { id: "a2", reqId: "REQ-2025-011", roleTitle: "Finance Analyst", type: "approval_pending", message: "Waiting for HR Head approval since 2 days" },
  { id: "a3", reqId: "REQ-2025-004", roleTitle: "UX Designer", type: "panel_missing", message: "Interview panel not configured" },
  { id: "a4", reqId: "REQ-2025-004", roleTitle: "UX Designer", type: "weights_incomplete", message: "Skill weights not finalized" },
  { id: "a5", reqId: "REQ-2025-006", roleTitle: "QA Automation Lead", type: "budget_missing", message: "Budget range not set" },
  { id: "a6", reqId: "REQ-2025-007", roleTitle: "Marketing Manager", type: "rejected", message: "Rejected by HR Head: Budget exceeds department allocation" },
  { id: "a7", reqId: "REQ-2025-009", roleTitle: "HR Business Partner", type: "ready_to_submit", message: "All sections complete — ready to submit for approval" },
  { id: "a8", reqId: "REQ-2025-012", roleTitle: "Customer Success Lead", type: "weights_incomplete", message: "JD not generated, skill weights and panel missing" },
];

export const orgList = ["Technology", "Operations", "Corporate Services", "Sales & Marketing"];

export const departmentList = ["Engineering", "Product", "Data & Analytics", "IT Support", "HR", "Finance", "Sales", "Customer Success"];

export const biasWords = [
  "young", "aggressive", "rockstar", "ninja", "guru", "manpower", "chairman",
  "guys", "freshers only", "energetic", "digital native", "culture fit",
  "native speaker", "able-bodied", "man hours", "strong-man"
];

export const roleTemplates = [
  { name: "Software Engineer", skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Git"], rounds: ["Technical Screening", "System Design", "Manager Round", "HR Round"] },
  { name: "Product Manager", skills: ["Product Strategy", "Stakeholder Management", "Data Analysis", "Agile", "User Research"], rounds: ["Case Study", "Product Sense", "Leadership", "HR Round"] },
  { name: "Sales Executive", skills: ["CRM", "Negotiation", "Lead Generation", "Presentation", "B2B Sales"], rounds: ["Role Play", "Sales Pitch", "Manager Round", "HR Round"] },
  { name: "Data Analyst", skills: ["SQL", "Python", "Tableau", "Statistics", "Excel"], rounds: ["Technical Assessment", "Case Study", "Manager Round", "HR Round"] },
  { name: "UX Designer", skills: ["Figma", "User Research", "Prototyping", "Usability Testing", "Design Systems"], rounds: ["Portfolio Review", "Design Challenge", "Manager Round", "HR Round"] },
];

export const psychometricQuestions = [
  { key: "ambiguity_tolerance", label: "Ambiguity Tolerance", type: "select" as const, options: ["Low", "Medium", "High"] },
  { key: "speed_vs_process", label: "Speed vs Process Orientation", type: "slider" as const, min: 1, max: 10 },
  { key: "stakeholder_exposure", label: "Stakeholder Exposure", type: "select" as const, options: ["Low", "Medium", "High"] },
  { key: "communication_intensity", label: "Communication Intensity", type: "select" as const, options: ["Low", "Medium", "High"] },
  { key: "ownership_level", label: "Ownership Level", type: "select" as const, options: ["Team Contributor", "Owner", "Lead"] },
  { key: "collaboration_style", label: "Collaboration Style", type: "select" as const, options: ["Independent", "Balanced", "Highly Collaborative"] },
  { key: "problem_type", label: "Problem Type", type: "select" as const, options: ["Build New", "Improve Existing", "Maintain & Support"] },
  { key: "attention_to_detail", label: "Attention to Detail", type: "select" as const, options: ["Low", "Medium", "High"] },
  { key: "resilience_under_pressure", label: "Resilience Under Pressure", type: "select" as const, options: ["Low", "Medium", "High"] },
  { key: "leadership_expectation", label: "Leadership Expectation", type: "select" as const, options: ["Yes", "No"] },
  { key: "work_mode", label: "Work Mode Required", type: "select" as const, options: ["Onsite", "Hybrid", "Remote"] },
  { key: "culture_traits", label: "Culture Traits (select up to 3)", type: "multiselect" as const, options: ["Ownership", "Humility", "Curiosity", "Discipline", "Empathy", "Innovation"] },
];

export const defaultJDSections = [
  { key: "summary", title: "Role Summary", content: "" },
  { key: "responsibilities", title: "Responsibilities", content: "" },
  { key: "required_skills", title: "Required Skills", content: "" },
  { key: "nice_to_have", title: "Nice-to-Have Skills", content: "" },
  { key: "tech_stack", title: "Tools & Tech Stack", content: "" },
  { key: "education", title: "Education", content: "" },
  { key: "soft_skills", title: "Soft Skills", content: "" },
];

/** Calculate health score for a requisition */
export function calcHealthScore(req: OwnerRequisition): number {
  let score = 0;
  if (req.jdGenerated) score += 20;
  if (req.skillsComplete) score += 20;
  if (req.panelComplete) score += 20;
  if (req.budgetSet) score += 20;
  if (req.psychComplete) score += 20;
  return score;
}

/** Get days since submitted */
export function daysSinceSubmitted(submittedAt?: string): number | null {
  if (!submittedAt) return null;
  const diff = Date.now() - new Date(submittedAt).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/** AI improvement suggestions based on req state */
export function getAISuggestions(req: OwnerRequisition): string[] {
  const suggestions: string[] = [];
  if (!req.budgetSet) suggestions.push("Add salary band to attract the right candidates");
  if (!req.jdGenerated) suggestions.push("Generate JD to define clear role expectations");
  if (!req.skillsComplete) suggestions.push("Set skill weights to enable AI scoring");
  if (!req.panelComplete) suggestions.push("Assign interview panel members");
  if (!req.psychComplete) suggestions.push("Answer psychometric questions for candidate-role fit");
  if (req.skillsComplete && req.difficulty === "High") suggestions.push("Reduce must-have skills to widen talent pool");
  if (req.budgetSet && req.budgetMax > 35000) suggestions.push("Consider adding remote option to attract more talent");
  if (req.jdGenerated) suggestions.push("Add a Round 2 for leadership assessment");
  return suggestions.slice(0, 4);
}
