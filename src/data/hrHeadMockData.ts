// ── HR Head Portal Mock Data ──

export interface HRRequisition {
  id: string;
  title: string;
  department: string;
  headcount: number;
  budgetMin: number;
  budgetMax: number;
  requestedJoinDate: string;
  requestedBy: string;
  status: "pending_approval" | "approved" | "sent_back";
  priority: "high" | "medium" | "low";
  createdAt: string;
  hiringType: "replacement" | "new_headcount";
  locationPolicy: "onsite" | "hybrid" | "remote";
  roundsRequested: number;
  skills: { name: string; weight: number; mustHave: boolean }[];
  jdSummary: string;
}

export interface FeasibilitySnapshot {
  reqId: string;
  skillsFitScore: number;
  expCompFitScore: number;
  difficultyToHire: "low" | "medium" | "high";
  recommendedSalaryAdjustment: number;
  aiRecommendation: string;
  locationImpact: string;
  marketMedianSalary: number;
}

export interface MarketIntelligence {
  role: string;
  marketMedianSalary: number;
  trendingSkills: string[];
  talentAvailability: "high" | "medium" | "low";
  expectedTimeToFill: number;
  competitorDemand: "high" | "medium" | "low";
  recommendedRounds: number;
}

export interface PipelineHealth {
  reqId: string;
  applied: number;
  screening: number;
  interview1: number;
  interview2: number;
  hrRound: number;
  offer: number;
  rejected: number;
}

export interface HRHeadTask {
  id: string;
  title: string;
  type: "approval" | "escalation" | "offer" | "policy" | "review";
  dueDate: string;
  assignedTo?: string;
  status: "pending" | "in_progress" | "done";
  priority: "high" | "medium" | "low";
}

export interface RiskFlag {
  reqId: string;
  type: "salary_mismatch" | "unrealistic_skills" | "approval_delay";
  message: string;
  severity: "high" | "medium";
}

// ── Requisitions (12) ──

export const hrRequisitions: HRRequisition[] = [
  {
    id: "REQ-101", title: "Senior Backend Engineer", department: "Engineering",
    headcount: 2, budgetMin: 25000, budgetMax: 38000,
    requestedJoinDate: "2026-04-15", requestedBy: "Arjun Mehta",
    status: "pending_approval", priority: "high", createdAt: "2026-02-01",
    hiringType: "new_headcount", locationPolicy: "hybrid", roundsRequested: 3,
    skills: [
      { name: "Node.js", weight: 9, mustHave: true },
      { name: "PostgreSQL", weight: 8, mustHave: true },
      { name: "Docker", weight: 7, mustHave: false },
      { name: "System Design", weight: 8, mustHave: true },
    ],
    jdSummary: "Build scalable microservices for the core payments platform. Must have 5+ years backend experience.",
  },
  {
    id: "REQ-102", title: "React Frontend Developer", department: "Engineering",
    headcount: 3, budgetMin: 18000, budgetMax: 28000,
    requestedJoinDate: "2026-04-01", requestedBy: "Arjun Mehta",
    status: "pending_approval", priority: "high", createdAt: "2026-02-05",
    hiringType: "new_headcount", locationPolicy: "onsite", roundsRequested: 3,
    skills: [
      { name: "React", weight: 9, mustHave: true },
      { name: "TypeScript", weight: 8, mustHave: true },
      { name: "Tailwind CSS", weight: 6, mustHave: false },
    ],
    jdSummary: "Develop and maintain candidate-facing portal and internal dashboards.",
  },
  {
    id: "REQ-103", title: "DevOps Engineer", department: "Engineering",
    headcount: 1, budgetMin: 22000, budgetMax: 35000,
    requestedJoinDate: "2026-05-01", requestedBy: "Arjun Mehta",
    status: "pending_approval", priority: "medium", createdAt: "2026-01-28",
    hiringType: "replacement", locationPolicy: "hybrid", roundsRequested: 3,
    skills: [
      { name: "AWS", weight: 9, mustHave: true },
      { name: "Kubernetes", weight: 8, mustHave: true },
      { name: "Terraform", weight: 7, mustHave: false },
      { name: "CI/CD", weight: 8, mustHave: true },
    ],
    jdSummary: "Manage cloud infrastructure and CI/CD pipelines for production systems.",
  },
  {
    id: "REQ-104", title: "QA Automation Lead", department: "Engineering",
    headcount: 1, budgetMin: 20000, budgetMax: 30000,
    requestedJoinDate: "2026-04-15", requestedBy: "Arjun Mehta",
    status: "pending_approval", priority: "medium", createdAt: "2026-02-10",
    hiringType: "new_headcount", locationPolicy: "onsite", roundsRequested: 2,
    skills: [
      { name: "Selenium", weight: 9, mustHave: true },
      { name: "Cypress", weight: 7, mustHave: false },
      { name: "API Testing", weight: 8, mustHave: true },
    ],
    jdSummary: "Lead test automation strategy across web and mobile platforms.",
  },
  {
    id: "REQ-105", title: "HR Business Partner", department: "Human Resources",
    headcount: 1, budgetMin: 15000, budgetMax: 22000,
    requestedJoinDate: "2026-03-15", requestedBy: "Nasreen FS",
    status: "approved", priority: "medium", createdAt: "2026-01-15",
    hiringType: "replacement", locationPolicy: "onsite", roundsRequested: 2,
    skills: [
      { name: "Employee Relations", weight: 9, mustHave: true },
      { name: "HRIS", weight: 7, mustHave: false },
      { name: "Policy Development", weight: 8, mustHave: true },
    ],
    jdSummary: "Partner with business units to drive HR initiatives and employee engagement.",
  },
  {
    id: "REQ-106", title: "Talent Acquisition Specialist", department: "Human Resources",
    headcount: 2, budgetMin: 12000, budgetMax: 18000,
    requestedJoinDate: "2026-03-01", requestedBy: "Nasreen FS",
    status: "approved", priority: "low", createdAt: "2026-01-20",
    hiringType: "new_headcount", locationPolicy: "hybrid", roundsRequested: 2,
    skills: [
      { name: "Sourcing", weight: 9, mustHave: true },
      { name: "ATS Tools", weight: 7, mustHave: false },
      { name: "Employer Branding", weight: 6, mustHave: false },
    ],
    jdSummary: "Drive end-to-end recruitment for tech and non-tech roles across the GCC region.",
  },
  {
    id: "REQ-107", title: "Sales Manager — Enterprise", department: "Sales",
    headcount: 1, budgetMin: 20000, budgetMax: 32000,
    requestedJoinDate: "2026-04-01", requestedBy: "Omar Hassan",
    status: "approved", priority: "high", createdAt: "2026-01-10",
    hiringType: "new_headcount", locationPolicy: "onsite", roundsRequested: 2,
    skills: [
      { name: "B2B Sales", weight: 9, mustHave: true },
      { name: "CRM (Salesforce)", weight: 7, mustHave: false },
      { name: "Negotiation", weight: 8, mustHave: true },
    ],
    jdSummary: "Lead enterprise sales efforts targeting Fortune 500 accounts in the MENA region.",
  },
  {
    id: "REQ-108", title: "Business Development Rep", department: "Sales",
    headcount: 3, budgetMin: 10000, budgetMax: 15000,
    requestedJoinDate: "2026-03-15", requestedBy: "Omar Hassan",
    status: "pending_approval", priority: "low", createdAt: "2026-02-12",
    hiringType: "new_headcount", locationPolicy: "onsite", roundsRequested: 2,
    skills: [
      { name: "Lead Generation", weight: 9, mustHave: true },
      { name: "Cold Calling", weight: 7, mustHave: false },
      { name: "CRM Tools", weight: 6, mustHave: false },
    ],
    jdSummary: "Generate qualified leads and book demos for the enterprise sales team.",
  },
  {
    id: "REQ-109", title: "Product Manager", department: "Product",
    headcount: 1, budgetMin: 28000, budgetMax: 42000,
    requestedJoinDate: "2026-05-01", requestedBy: "Priya Sharma",
    status: "approved", priority: "high", createdAt: "2026-01-18",
    hiringType: "replacement", locationPolicy: "hybrid", roundsRequested: 3,
    skills: [
      { name: "Product Strategy", weight: 9, mustHave: true },
      { name: "Data Analysis", weight: 8, mustHave: true },
      { name: "Agile/Scrum", weight: 7, mustHave: false },
    ],
    jdSummary: "Own the product roadmap for the AI-powered hiring platform.",
  },
  {
    id: "REQ-110", title: "UX Researcher", department: "Product",
    headcount: 1, budgetMin: 16000, budgetMax: 24000,
    requestedJoinDate: "2026-04-15", requestedBy: "Priya Sharma",
    status: "sent_back", priority: "medium", createdAt: "2026-01-25",
    hiringType: "new_headcount", locationPolicy: "remote", roundsRequested: 2,
    skills: [
      { name: "User Research", weight: 9, mustHave: true },
      { name: "Usability Testing", weight: 8, mustHave: true },
      { name: "Figma", weight: 6, mustHave: false },
    ],
    jdSummary: "Conduct user research to inform product decisions and improve UX across all touchpoints.",
  },
  {
    id: "REQ-111", title: "Financial Analyst", department: "Finance",
    headcount: 1, budgetMin: 14000, budgetMax: 20000,
    requestedJoinDate: "2026-03-01", requestedBy: "Faisal Al-Rashid",
    status: "approved", priority: "medium", createdAt: "2026-01-12",
    hiringType: "replacement", locationPolicy: "onsite", roundsRequested: 2,
    skills: [
      { name: "Financial Modeling", weight: 9, mustHave: true },
      { name: "Excel Advanced", weight: 8, mustHave: true },
      { name: "SAP", weight: 6, mustHave: false },
    ],
    jdSummary: "Support FP&A team with monthly forecasting, budgeting, and variance analysis.",
  },
  {
    id: "REQ-112", title: "Accounts Payable Specialist", department: "Finance",
    headcount: 1, budgetMin: 8000, budgetMax: 12000,
    requestedJoinDate: "2026-03-15", requestedBy: "Faisal Al-Rashid",
    status: "sent_back", priority: "low", createdAt: "2026-02-08",
    hiringType: "new_headcount", locationPolicy: "onsite", roundsRequested: 1,
    skills: [
      { name: "AP Processing", weight: 9, mustHave: true },
      { name: "ERP Systems", weight: 7, mustHave: false },
      { name: "Reconciliation", weight: 8, mustHave: true },
    ],
    jdSummary: "Process vendor invoices, manage payment cycles, and perform monthly reconciliation.",
  },
];

// ── Feasibility Snapshots ──

export const feasibilityData: FeasibilitySnapshot[] = [
  { reqId: "REQ-101", skillsFitScore: 78, expCompFitScore: 72, difficultyToHire: "high", recommendedSalaryAdjustment: 12, aiRecommendation: "Increase budget by 12% to attract senior talent. Consider allowing remote to widen pool.", locationImpact: "UAE — Limited local supply", marketMedianSalary: 33000 },
  { reqId: "REQ-102", skillsFitScore: 85, expCompFitScore: 88, difficultyToHire: "medium", recommendedSalaryAdjustment: 0, aiRecommendation: "Budget is well-aligned with market. Good candidate availability in UAE.", locationImpact: "UAE — Moderate supply", marketMedianSalary: 22000 },
  { reqId: "REQ-103", skillsFitScore: 65, expCompFitScore: 60, difficultyToHire: "high", recommendedSalaryAdjustment: 18, aiRecommendation: "Kubernetes + AWS combo is premium. Increase budget by 18% or relax Terraform requirement.", locationImpact: "UAE — Scarce", marketMedianSalary: 32000 },
  { reqId: "REQ-104", skillsFitScore: 82, expCompFitScore: 80, difficultyToHire: "medium", recommendedSalaryAdjustment: 5, aiRecommendation: "Slight budget increase recommended. Consider accepting manual testing experience.", locationImpact: "UAE — Moderate", marketMedianSalary: 24000 },
  { reqId: "REQ-105", skillsFitScore: 90, expCompFitScore: 92, difficultyToHire: "low", recommendedSalaryAdjustment: 0, aiRecommendation: "Well-matched. Strong local talent pool available.", locationImpact: "UAE — High supply", marketMedianSalary: 18000 },
  { reqId: "REQ-106", skillsFitScore: 88, expCompFitScore: 85, difficultyToHire: "low", recommendedSalaryAdjustment: 0, aiRecommendation: "Strong alignment. Consider hybrid model to attract top candidates.", locationImpact: "GCC — High supply", marketMedianSalary: 15000 },
  { reqId: "REQ-107", skillsFitScore: 72, expCompFitScore: 68, difficultyToHire: "high", recommendedSalaryAdjustment: 15, aiRecommendation: "Enterprise sales talent in MENA is competitive. Increase OTE by 15%.", locationImpact: "UAE — Competitive market", marketMedianSalary: 30000 },
  { reqId: "REQ-108", skillsFitScore: 92, expCompFitScore: 90, difficultyToHire: "low", recommendedSalaryAdjustment: 0, aiRecommendation: "Budget well-suited for BDR role. Large candidate pool available.", locationImpact: "UAE — High supply", marketMedianSalary: 12000 },
  { reqId: "REQ-109", skillsFitScore: 70, expCompFitScore: 65, difficultyToHire: "high", recommendedSalaryAdjustment: 20, aiRecommendation: "PM with AI product experience is rare. Increase budget by 20% or consider 2 mid-level PMs.", locationImpact: "UAE/Remote — Scarce", marketMedianSalary: 38000 },
  { reqId: "REQ-110", skillsFitScore: 75, expCompFitScore: 70, difficultyToHire: "medium", recommendedSalaryAdjustment: 10, aiRecommendation: "UX Research talent available remotely. Budget slightly below market for senior level.", locationImpact: "Remote — Good supply", marketMedianSalary: 21000 },
  { reqId: "REQ-111", skillsFitScore: 88, expCompFitScore: 90, difficultyToHire: "low", recommendedSalaryAdjustment: 0, aiRecommendation: "Well-positioned. Strong local talent pool with SAP experience.", locationImpact: "UAE — High supply", marketMedianSalary: 17000 },
  { reqId: "REQ-112", skillsFitScore: 94, expCompFitScore: 95, difficultyToHire: "low", recommendedSalaryAdjustment: 0, aiRecommendation: "Standard role, budget is appropriate. Quick fill expected.", locationImpact: "UAE — Abundant", marketMedianSalary: 10000 },
];

// ── Market Intelligence ──

export const marketIntelligence: MarketIntelligence[] = [
  { role: "Senior Backend Engineer", marketMedianSalary: 33000, trendingSkills: ["Go", "Rust", "gRPC", "Event-Driven Architecture", "PostgreSQL"], talentAvailability: "low", expectedTimeToFill: 45, competitorDemand: "high", recommendedRounds: 3 },
  { role: "React Frontend Developer", marketMedianSalary: 22000, trendingSkills: ["Next.js", "TypeScript", "Tailwind CSS", "React Query", "Zustand"], talentAvailability: "medium", expectedTimeToFill: 30, competitorDemand: "high", recommendedRounds: 3 },
  { role: "DevOps Engineer", marketMedianSalary: 32000, trendingSkills: ["Kubernetes", "GitOps", "Terraform", "ArgoCD", "Observability"], talentAvailability: "low", expectedTimeToFill: 42, competitorDemand: "high", recommendedRounds: 3 },
  { role: "QA Automation Lead", marketMedianSalary: 24000, trendingSkills: ["Playwright", "Cypress", "API Testing", "Performance Testing", "CI Integration"], talentAvailability: "medium", expectedTimeToFill: 28, competitorDemand: "medium", recommendedRounds: 2 },
  { role: "HR Business Partner", marketMedianSalary: 18000, trendingSkills: ["HR Analytics", "Change Management", "Employee Experience", "DEI", "HRIS"], talentAvailability: "high", expectedTimeToFill: 18, competitorDemand: "low", recommendedRounds: 2 },
  { role: "Sales Manager — Enterprise", marketMedianSalary: 30000, trendingSkills: ["Consultative Selling", "Account-Based Marketing", "SaaS Sales", "Revenue Ops", "MEDDIC"], talentAvailability: "low", expectedTimeToFill: 40, competitorDemand: "high", recommendedRounds: 2 },
  { role: "Product Manager", marketMedianSalary: 38000, trendingSkills: ["AI/ML Products", "Growth Hacking", "Data-Driven PM", "B2B SaaS", "OKRs"], talentAvailability: "low", expectedTimeToFill: 50, competitorDemand: "high", recommendedRounds: 3 },
  { role: "UX Researcher", marketMedianSalary: 21000, trendingSkills: ["Mixed Methods", "Accessibility", "Design Systems", "Journey Mapping", "Quant Research"], talentAvailability: "medium", expectedTimeToFill: 25, competitorDemand: "medium", recommendedRounds: 2 },
  { role: "Financial Analyst", marketMedianSalary: 17000, trendingSkills: ["Power BI", "Python for Finance", "SAP", "Forecasting", "Scenario Analysis"], talentAvailability: "high", expectedTimeToFill: 20, competitorDemand: "low", recommendedRounds: 2 },
];

// ── Pipeline Health ──

export const pipelineHealth: PipelineHealth[] = [
  { reqId: "REQ-101", applied: 48, screening: 32, interview1: 14, interview2: 8, hrRound: 4, offer: 2, rejected: 12 },
  { reqId: "REQ-102", applied: 62, screening: 40, interview1: 18, interview2: 10, hrRound: 5, offer: 3, rejected: 15 },
  { reqId: "REQ-103", applied: 28, screening: 18, interview1: 8, interview2: 4, hrRound: 2, offer: 1, rejected: 8 },
  { reqId: "REQ-104", applied: 22, screening: 15, interview1: 7, interview2: 3, hrRound: 2, offer: 1, rejected: 5 },
  { reqId: "REQ-105", applied: 35, screening: 25, interview1: 12, interview2: 6, hrRound: 3, offer: 2, rejected: 8 },
  { reqId: "REQ-106", applied: 55, screening: 38, interview1: 16, interview2: 8, hrRound: 4, offer: 2, rejected: 10 },
  { reqId: "REQ-107", applied: 30, screening: 20, interview1: 10, interview2: 5, hrRound: 3, offer: 1, rejected: 7 },
  { reqId: "REQ-108", applied: 72, screening: 50, interview1: 22, interview2: 12, hrRound: 6, offer: 3, rejected: 18 },
  { reqId: "REQ-109", applied: 40, screening: 28, interview1: 12, interview2: 6, hrRound: 3, offer: 1, rejected: 9 },
  { reqId: "REQ-110", applied: 18, screening: 12, interview1: 5, interview2: 2, hrRound: 1, offer: 0, rejected: 4 },
  { reqId: "REQ-111", applied: 32, screening: 22, interview1: 10, interview2: 5, hrRound: 3, offer: 2, rejected: 6 },
  { reqId: "REQ-112", applied: 25, screening: 18, interview1: 8, interview2: 4, hrRound: 2, offer: 1, rejected: 5 },
];

// ── HR Head Tasks ──

export const hrHeadTasks: HRHeadTask[] = [
  { id: "T-001", title: "Approve Senior Backend Engineer requisition (REQ-101)", type: "approval", dueDate: "2026-02-18", status: "pending", priority: "high" },
  { id: "T-002", title: "Review feasibility mismatch for Product Manager (REQ-109)", type: "review", dueDate: "2026-02-18", status: "pending", priority: "high" },
  { id: "T-003", title: "Escalation: Sales Manager requisition delayed 25 days", type: "escalation", dueDate: "2026-02-18", status: "pending", priority: "high" },
  { id: "T-004", title: "Offer approval pending for DevOps Engineer (REQ-103)", type: "offer", dueDate: "2026-02-19", status: "pending", priority: "medium" },
  { id: "T-005", title: "Policy exception request: Remote hiring for UX Researcher", type: "policy", dueDate: "2026-02-19", status: "pending", priority: "medium" },
  { id: "T-006", title: "Approve React Frontend Developer budget increase", type: "approval", dueDate: "2026-02-20", status: "pending", priority: "medium" },
  { id: "T-007", title: "Review QA Automation Lead JD and skill weights", type: "review", dueDate: "2026-02-20", status: "in_progress", priority: "low" },
  { id: "T-008", title: "Approve BDR hiring — 3 headcount request", type: "approval", dueDate: "2026-02-21", status: "pending", priority: "low" },
  { id: "T-009", title: "Sign off on updated interview panel for Finance roles", type: "review", dueDate: "2026-02-21", status: "pending", priority: "low" },
  { id: "T-010", title: "Quarterly hiring budget review with CFO", type: "review", dueDate: "2026-02-22", status: "pending", priority: "high" },
];

// ── Risk Flags ──

export const riskFlags: RiskFlag[] = [
  { reqId: "REQ-101", type: "salary_mismatch", message: "Budget 25K–38K AED is 12% below market median (33K). Risk of low candidate interest.", severity: "high" },
  { reqId: "REQ-109", type: "salary_mismatch", message: "PM budget 28K–42K AED is 20% below market for AI-product experience (38K median).", severity: "high" },
  { reqId: "REQ-103", type: "unrealistic_skills", message: "Requiring AWS + Kubernetes + Terraform + CI/CD as must-haves narrows pool significantly.", severity: "medium" },
  { reqId: "REQ-107", type: "approval_delay", message: "Requisition open for 39 days without final approval. Exceeds 14-day SLA.", severity: "high" },
];

// ── KPI Summary ──

export const kpiSummary = {
  avgTimeToHire: 28,
  offerAcceptanceRate: 82,
  costPerHire: 8500,
  activeRequisitions: 12,
  bottleneckStage: "Interview Round 1",
  totalCandidatesInPipeline: 467,
  hiredThisMonth: 5,
  pendingApprovals: 5,
};

// ── Compliance Data ──

export const complianceData = {
  biasShieldStatus: true,
  transcriptRetentionMonths: 6,
  consentCompliance: 98,
  missingApprovals: 2,
  psychometricEnabled: false,
  shareableSummaryPolicy: "Candidates can view interview feedback summary (no scores or internal notes)",
};
