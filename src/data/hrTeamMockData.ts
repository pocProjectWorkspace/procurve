export interface HRCase {
  id: string;
  candidateName: string;
  role: string;
  stage: "hr_round_pending" | "hr_round_scheduled" | "hr_round_done" | "offer_draft" | "offer_sent" | "docs_pending" | "docs_verified" | "onboarding";
  overallScore: number;
  interviewOutcomes: { r1: string; r2: string; r3: string };
  salaryBand: { min: number; max: number };
  expectedSalary: number;
  currentSalary?: number;
  assignedHR: string;
  lastActivity: string;
  email: string;
  phone: string;
  location: string;
  noticePeriod: string;
  experience: string;
  department: string;
  hrRoundNotes?: {
    motivation: boolean;
    cultureFit: boolean;
    noticePeriod: boolean;
    salaryExpectation: boolean;
    workAuthorization: boolean;
    relocation: boolean;
    notes: string;
    rating: number;
    recommendation: "select" | "hold" | "reject";
  };
  documents?: {
    type: string;
    status: "pending" | "uploaded" | "verified" | "rejected";
    url?: string;
  }[];
  offer?: {
    status: "draft" | "sent" | "accepted" | "rejected";
    salary: number;
    joiningDate: string;
    contractType: string;
    probationPeriod: string;
    benefits: string[];
  };
}

export const hrCasesMockData: HRCase[] = [
  {
    id: "hrc-001",
    candidateName: "Arjun Mehta",
    role: "Senior Frontend Engineer",
    stage: "hr_round_pending",
    overallScore: 87,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Strong Pass" },
    salaryBand: { min: 25000, max: 35000 },
    expectedSalary: 30000,
    currentSalary: 24000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "2 hours ago",
    email: "arjun.mehta@email.com",
    phone: "+971-50-123-4567",
    location: "Dubai, UAE",
    noticePeriod: "30 days",
    experience: "6 years",
    department: "Engineering",
  },
  {
    id: "hrc-002",
    candidateName: "Priya Sharma",
    role: "Product Manager",
    stage: "hr_round_scheduled",
    overallScore: 82,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Pass" },
    salaryBand: { min: 30000, max: 42000 },
    expectedSalary: 38000,
    currentSalary: 32000,
    assignedHR: "Omar Hassan",
    lastActivity: "1 day ago",
    email: "priya.sharma@email.com",
    phone: "+971-55-234-5678",
    location: "Abu Dhabi, UAE",
    noticePeriod: "60 days",
    experience: "8 years",
    department: "Product",
  },
  {
    id: "hrc-003",
    candidateName: "Ravi Patel",
    role: "DevOps Engineer",
    stage: "offer_draft",
    overallScore: 91,
    interviewOutcomes: { r1: "Strong Pass", r2: "Pass", r3: "Strong Pass" },
    salaryBand: { min: 28000, max: 38000 },
    expectedSalary: 45000,
    currentSalary: 35000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "3 hours ago",
    email: "ravi.patel@email.com",
    phone: "+971-50-345-6789",
    location: "Dubai, UAE",
    noticePeriod: "90 days",
    experience: "10 years",
    department: "Infrastructure",
    hrRoundNotes: {
      motivation: true, cultureFit: true, noticePeriod: true,
      salaryExpectation: false, workAuthorization: true, relocation: true,
      notes: "Strong candidate. Salary expectation above band — needs approval. Excellent cultural fit.",
      rating: 4, recommendation: "select",
    },
  },
  {
    id: "hrc-004",
    candidateName: "Layla Mohammed",
    role: "UX Designer",
    stage: "offer_sent",
    overallScore: 85,
    interviewOutcomes: { r1: "Pass", r2: "Strong Pass", r3: "Pass" },
    salaryBand: { min: 20000, max: 28000 },
    expectedSalary: 25000,
    currentSalary: 20000,
    assignedHR: "Omar Hassan",
    lastActivity: "5 hours ago",
    email: "layla.m@email.com",
    phone: "+971-56-456-7890",
    location: "Sharjah, UAE",
    noticePeriod: "30 days",
    experience: "5 years",
    department: "Design",
    offer: {
      status: "sent",
      salary: 25000,
      joiningDate: "2026-04-01",
      contractType: "Permanent",
      probationPeriod: "3 months",
      benefits: ["Health Insurance", "Annual Flight", "Education Allowance"],
    },
  },
  {
    id: "hrc-005",
    candidateName: "Ahmed Al-Farsi",
    role: "Data Analyst",
    stage: "docs_pending",
    overallScore: 79,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Hold" },
    salaryBand: { min: 18000, max: 25000 },
    expectedSalary: 22000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "1 day ago",
    email: "ahmed.farsi@email.com",
    phone: "+971-50-567-8901",
    location: "Dubai, UAE",
    noticePeriod: "30 days",
    experience: "3 years",
    department: "Analytics",
    documents: [
      { type: "Passport", status: "uploaded" },
      { type: "Emirates ID", status: "pending" },
      { type: "Education Certificate", status: "uploaded" },
      { type: "Experience Letter", status: "pending" },
    ],
  },
  {
    id: "hrc-006",
    candidateName: "Neha Gupta",
    role: "Backend Engineer",
    stage: "docs_verified",
    overallScore: 88,
    interviewOutcomes: { r1: "Strong Pass", r2: "Pass", r3: "Pass" },
    salaryBand: { min: 26000, max: 36000 },
    expectedSalary: 32000,
    currentSalary: 28000,
    assignedHR: "Omar Hassan",
    lastActivity: "2 days ago",
    email: "neha.gupta@email.com",
    phone: "+971-55-678-9012",
    location: "Dubai, UAE",
    noticePeriod: "60 days",
    experience: "7 years",
    department: "Engineering",
    documents: [
      { type: "Passport", status: "verified" },
      { type: "Emirates ID", status: "verified" },
      { type: "Education Certificate", status: "verified" },
      { type: "Visa", status: "verified" },
    ],
  },
  {
    id: "hrc-007",
    candidateName: "Sana Rizvi",
    role: "QA Lead",
    stage: "hr_round_pending",
    overallScore: 76,
    interviewOutcomes: { r1: "Pass", r2: "Hold", r3: "Pass" },
    salaryBand: { min: 22000, max: 30000 },
    expectedSalary: 28000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "4 hours ago",
    email: "sana.rizvi@email.com",
    phone: "+971-50-789-0123",
    location: "Ajman, UAE",
    noticePeriod: "30 days",
    experience: "5 years",
    department: "Quality",
  },
  {
    id: "hrc-008",
    candidateName: "Khalid bin Zayed",
    role: "Cloud Architect",
    stage: "hr_round_done",
    overallScore: 93,
    interviewOutcomes: { r1: "Strong Pass", r2: "Strong Pass", r3: "Strong Pass" },
    salaryBand: { min: 40000, max: 55000 },
    expectedSalary: 50000,
    currentSalary: 42000,
    assignedHR: "Omar Hassan",
    lastActivity: "6 hours ago",
    email: "khalid.zayed@email.com",
    phone: "+971-56-890-1234",
    location: "Abu Dhabi, UAE",
    noticePeriod: "90 days",
    experience: "12 years",
    department: "Infrastructure",
    hrRoundNotes: {
      motivation: true, cultureFit: true, noticePeriod: true,
      salaryExpectation: true, workAuthorization: true, relocation: false,
      notes: "Exceptional candidate. Strong technical depth. Within salary band. Not open to relocation outside Abu Dhabi.",
      rating: 5, recommendation: "select",
    },
  },
  {
    id: "hrc-009",
    candidateName: "Deepa Nair",
    role: "Marketing Manager",
    stage: "hr_round_pending",
    overallScore: 74,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Hold" },
    salaryBand: { min: 24000, max: 32000 },
    expectedSalary: 35000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "3 days ago",
    email: "deepa.nair@email.com",
    phone: "+971-55-901-2345",
    location: "Dubai, UAE",
    noticePeriod: "30 days",
    experience: "6 years",
    department: "Marketing",
  },
  {
    id: "hrc-010",
    candidateName: "Tariq Al-Mansour",
    role: "Finance Controller",
    stage: "offer_draft",
    overallScore: 86,
    interviewOutcomes: { r1: "Pass", r2: "Strong Pass", r3: "Pass" },
    salaryBand: { min: 35000, max: 48000 },
    expectedSalary: 42000,
    currentSalary: 38000,
    assignedHR: "Omar Hassan",
    lastActivity: "1 day ago",
    email: "tariq.mansour@email.com",
    phone: "+971-50-012-3456",
    location: "Dubai, UAE",
    noticePeriod: "60 days",
    experience: "9 years",
    department: "Finance",
    hrRoundNotes: {
      motivation: true, cultureFit: true, noticePeriod: true,
      salaryExpectation: true, workAuthorization: true, relocation: true,
      notes: "Well-rounded candidate with excellent finance background. Within band.",
      rating: 4, recommendation: "select",
    },
  },
  {
    id: "hrc-011",
    candidateName: "Meera Kapoor",
    role: "HR Business Partner",
    stage: "hr_round_scheduled",
    overallScore: 80,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Pass" },
    salaryBand: { min: 22000, max: 30000 },
    expectedSalary: 27000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "8 hours ago",
    email: "meera.kapoor@email.com",
    phone: "+971-56-123-4567",
    location: "Dubai, UAE",
    noticePeriod: "30 days",
    experience: "4 years",
    department: "HR",
  },
  {
    id: "hrc-012",
    candidateName: "Yousef Al-Khatib",
    role: "Solution Architect",
    stage: "hr_round_pending",
    overallScore: 89,
    interviewOutcomes: { r1: "Strong Pass", r2: "Pass", r3: "Strong Pass" },
    salaryBand: { min: 38000, max: 50000 },
    expectedSalary: 46000,
    currentSalary: 40000,
    assignedHR: "Omar Hassan",
    lastActivity: "5 hours ago",
    email: "yousef.khatib@email.com",
    phone: "+971-50-234-5678",
    location: "Dubai, UAE",
    noticePeriod: "60 days",
    experience: "11 years",
    department: "Engineering",
  },
  {
    id: "hrc-013",
    candidateName: "Ananya Iyer",
    role: "Content Strategist",
    stage: "offer_sent",
    overallScore: 77,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Hold" },
    salaryBand: { min: 16000, max: 22000 },
    expectedSalary: 20000,
    currentSalary: 17000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "2 days ago",
    email: "ananya.iyer@email.com",
    phone: "+971-55-345-6789",
    location: "Sharjah, UAE",
    noticePeriod: "30 days",
    experience: "3 years",
    department: "Marketing",
    offer: {
      status: "accepted",
      salary: 20000,
      joiningDate: "2026-03-15",
      contractType: "Permanent",
      probationPeriod: "6 months",
      benefits: ["Health Insurance", "Annual Flight"],
    },
  },
  {
    id: "hrc-014",
    candidateName: "Hassan Mirza",
    role: "Security Engineer",
    stage: "hr_round_done",
    overallScore: 84,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Strong Pass" },
    salaryBand: { min: 30000, max: 40000 },
    expectedSalary: 36000,
    currentSalary: 30000,
    assignedHR: "Omar Hassan",
    lastActivity: "12 hours ago",
    email: "hassan.mirza@email.com",
    phone: "+971-50-456-7890",
    location: "Dubai, UAE",
    noticePeriod: "60 days",
    experience: "7 years",
    department: "Security",
    hrRoundNotes: {
      motivation: true, cultureFit: false, noticePeriod: true,
      salaryExpectation: true, workAuthorization: true, relocation: true,
      notes: "Good technical skills but some culture fit concerns. Discuss further with team lead.",
      rating: 3, recommendation: "hold",
    },
  },
  {
    id: "hrc-015",
    candidateName: "Divya Menon",
    role: "Project Manager",
    stage: "docs_pending",
    overallScore: 81,
    interviewOutcomes: { r1: "Pass", r2: "Pass", r3: "Pass" },
    salaryBand: { min: 28000, max: 36000 },
    expectedSalary: 33000,
    currentSalary: 29000,
    assignedHR: "Fatima Al-Rashid",
    lastActivity: "1 day ago",
    email: "divya.menon@email.com",
    phone: "+971-56-567-8901",
    location: "Dubai, UAE",
    noticePeriod: "30 days",
    experience: "6 years",
    department: "PMO",
    documents: [
      { type: "Passport", status: "uploaded" },
      { type: "Education Certificate", status: "verified" },
      { type: "Experience Letter", status: "pending" },
    ],
  },
];

export const stageLabels: Record<string, string> = {
  hr_round_pending: "HR Round Pending",
  hr_round_scheduled: "HR Round Scheduled",
  hr_round_done: "HR Round Done",
  offer_draft: "Offer Draft",
  offer_sent: "Offer Sent",
  docs_pending: "Docs Pending",
  docs_verified: "Docs Verified",
  onboarding: "Onboarding",
};

export const stageColors: Record<string, string> = {
  hr_round_pending: "bg-yellow-100 text-yellow-800",
  hr_round_scheduled: "bg-blue-100 text-blue-800",
  hr_round_done: "bg-indigo-100 text-indigo-800",
  offer_draft: "bg-orange-100 text-orange-800",
  offer_sent: "bg-purple-100 text-purple-800",
  docs_pending: "bg-red-100 text-red-800",
  docs_verified: "bg-green-100 text-green-800",
  onboarding: "bg-emerald-100 text-emerald-800",
};

export const hrAnalyticsMockData = {
  timeToHire: [
    { department: "Engineering", days: 42 },
    { department: "Product", days: 35 },
    { department: "Design", days: 28 },
    { department: "Marketing", days: 25 },
    { department: "Finance", days: 38 },
  ],
  offerAcceptance: { accepted: 18, rejected: 4, pending: 3 },
  dropOff: [
    { stage: "Applied", count: 250 },
    { stage: "Screened", count: 120 },
    { stage: "Interview", count: 65 },
    { stage: "HR Round", count: 40 },
    { stage: "Offer", count: 25 },
    { stage: "Joined", count: 18 },
  ],
  demandByDept: [
    { department: "Engineering", openRoles: 12, filled: 8 },
    { department: "Product", openRoles: 5, filled: 3 },
    { department: "Design", openRoles: 4, filled: 4 },
    { department: "Marketing", openRoles: 3, filled: 1 },
    { department: "Finance", openRoles: 2, filled: 2 },
  ],
  salaryVsBand: [
    { role: "Senior Engineer", avgOffer: 31000, bandMid: 30000 },
    { role: "Product Manager", avgOffer: 37000, bandMid: 36000 },
    { role: "UX Designer", avgOffer: 24000, bandMid: 24000 },
    { role: "DevOps Engineer", avgOffer: 34000, bandMid: 33000 },
    { role: "Data Analyst", avgOffer: 21000, bandMid: 21500 },
  ],
};

// HR Rounds mock data
export interface HRRound {
  id: string;
  caseId: string;
  candidateName: string;
  role: string;
  department: string;
  hrOwner: string;
  scheduledDate: string;
  scheduledTime: string;
  mode: "in-portal" | "teams" | "zoom";
  status: "scheduled" | "completed" | "pending" | "cancelled";
  notes?: string;
  rating?: number;
  recommendation?: "select" | "hold" | "reject";
}

export const hrRoundsMockData: HRRound[] = [
  { id: "hrr-001", caseId: "hrc-002", candidateName: "Priya Sharma", role: "Product Manager", department: "Product", hrOwner: "Omar Hassan", scheduledDate: "2026-02-20", scheduledTime: "10:00 AM", mode: "teams", status: "scheduled" },
  { id: "hrr-002", caseId: "hrc-011", candidateName: "Meera Kapoor", role: "HR Business Partner", department: "HR", hrOwner: "Fatima Al-Rashid", scheduledDate: "2026-02-21", scheduledTime: "2:00 PM", mode: "in-portal", status: "scheduled" },
  { id: "hrr-003", caseId: "hrc-008", candidateName: "Khalid bin Zayed", role: "Cloud Architect", department: "Infrastructure", hrOwner: "Omar Hassan", scheduledDate: "2026-02-18", scheduledTime: "11:00 AM", mode: "zoom", status: "completed", notes: "Exceptional candidate. Strong technical depth.", rating: 5, recommendation: "select" },
  { id: "hrr-004", caseId: "hrc-014", candidateName: "Hassan Mirza", role: "Security Engineer", department: "Security", hrOwner: "Omar Hassan", scheduledDate: "2026-02-17", scheduledTime: "3:00 PM", mode: "teams", status: "completed", notes: "Good skills but culture fit concerns.", rating: 3, recommendation: "hold" },
  { id: "hrr-005", caseId: "hrc-010", candidateName: "Tariq Al-Mansour", role: "Finance Controller", department: "Finance", hrOwner: "Omar Hassan", scheduledDate: "2026-02-16", scheduledTime: "9:30 AM", mode: "in-portal", status: "completed", notes: "Well-rounded candidate.", rating: 4, recommendation: "select" },
  { id: "hrr-006", caseId: "hrc-001", candidateName: "Arjun Mehta", role: "Senior Frontend Engineer", department: "Engineering", hrOwner: "Fatima Al-Rashid", scheduledDate: "2026-02-22", scheduledTime: "1:00 PM", mode: "teams", status: "pending" },
  { id: "hrr-007", caseId: "hrc-007", candidateName: "Sana Rizvi", role: "QA Lead", department: "Quality", hrOwner: "Fatima Al-Rashid", scheduledDate: "2026-02-23", scheduledTime: "10:30 AM", mode: "zoom", status: "pending" },
  { id: "hrr-008", caseId: "hrc-009", candidateName: "Deepa Nair", role: "Marketing Manager", department: "Marketing", hrOwner: "Fatima Al-Rashid", scheduledDate: "2026-02-24", scheduledTime: "4:00 PM", mode: "in-portal", status: "pending" },
  { id: "hrr-009", caseId: "hrc-012", candidateName: "Yousef Al-Khatib", role: "Solution Architect", department: "Engineering", hrOwner: "Omar Hassan", scheduledDate: "2026-02-25", scheduledTime: "11:30 AM", mode: "teams", status: "pending" },
];

// Offers pipeline mock data
export interface OfferPipeline {
  id: string;
  caseId: string;
  candidateName: string;
  role: string;
  department: string;
  expectedSalary: number;
  bandMin: number;
  bandMax: number;
  suggestedSalary?: number;
  aiRecommendation: "proceed" | "negotiate" | "need_approval";
  offerStatus: "no_offer" | "draft" | "sent" | "accepted" | "rejected";
  approvalStatus: "not_required" | "pending" | "approved" | "rejected";
}

export const offersPipelineMockData: OfferPipeline[] = [
  { id: "ofp-001", caseId: "hrc-003", candidateName: "Ravi Patel", role: "DevOps Engineer", department: "Infrastructure", expectedSalary: 45000, bandMin: 28000, bandMax: 38000, suggestedSalary: 38000, aiRecommendation: "need_approval", offerStatus: "draft", approvalStatus: "pending" },
  { id: "ofp-002", caseId: "hrc-004", candidateName: "Layla Mohammed", role: "UX Designer", department: "Design", expectedSalary: 25000, bandMin: 20000, bandMax: 28000, suggestedSalary: 25000, aiRecommendation: "proceed", offerStatus: "sent", approvalStatus: "not_required" },
  { id: "ofp-003", caseId: "hrc-010", candidateName: "Tariq Al-Mansour", role: "Finance Controller", department: "Finance", expectedSalary: 42000, bandMin: 35000, bandMax: 48000, suggestedSalary: 42000, aiRecommendation: "proceed", offerStatus: "draft", approvalStatus: "not_required" },
  { id: "ofp-004", caseId: "hrc-008", candidateName: "Khalid bin Zayed", role: "Cloud Architect", department: "Infrastructure", expectedSalary: 50000, bandMin: 40000, bandMax: 55000, suggestedSalary: 50000, aiRecommendation: "proceed", offerStatus: "no_offer", approvalStatus: "not_required" },
  { id: "ofp-005", caseId: "hrc-009", candidateName: "Deepa Nair", role: "Marketing Manager", department: "Marketing", expectedSalary: 35000, bandMin: 24000, bandMax: 32000, suggestedSalary: 32000, aiRecommendation: "need_approval", offerStatus: "no_offer", approvalStatus: "not_required" },
  { id: "ofp-006", caseId: "hrc-013", candidateName: "Ananya Iyer", role: "Content Strategist", department: "Marketing", expectedSalary: 20000, bandMin: 16000, bandMax: 22000, suggestedSalary: 20000, aiRecommendation: "proceed", offerStatus: "sent", approvalStatus: "not_required" },
  { id: "ofp-007", caseId: "hrc-014", candidateName: "Hassan Mirza", role: "Security Engineer", department: "Security", expectedSalary: 36000, bandMin: 30000, bandMax: 40000, suggestedSalary: 35000, aiRecommendation: "negotiate", offerStatus: "no_offer", approvalStatus: "not_required" },
];

// Documents mock data
export interface DocTracking {
  id: string;
  caseId: string;
  candidateName: string;
  role: string;
  documents: { type: string; status: "pending" | "uploaded" | "verified" | "rejected"; rejectionReason?: string }[];
  overallStatus: "pending" | "partial" | "complete" | "verified";
}

export const docsTrackingMockData: DocTracking[] = [
  { id: "doc-001", caseId: "hrc-005", candidateName: "Ahmed Al-Farsi", role: "Data Analyst", documents: [{ type: "Passport", status: "uploaded" }, { type: "Emirates ID", status: "pending" }, { type: "Education Certificate", status: "uploaded" }, { type: "Experience Letter", status: "pending" }], overallStatus: "partial" },
  { id: "doc-002", caseId: "hrc-006", candidateName: "Neha Gupta", role: "Backend Engineer", documents: [{ type: "Passport", status: "verified" }, { type: "Emirates ID", status: "verified" }, { type: "Education Certificate", status: "verified" }, { type: "Visa", status: "verified" }], overallStatus: "verified" },
  { id: "doc-003", caseId: "hrc-015", candidateName: "Divya Menon", role: "Project Manager", documents: [{ type: "Passport", status: "uploaded" }, { type: "Education Certificate", status: "verified" }, { type: "Experience Letter", status: "pending" }], overallStatus: "partial" },
  { id: "doc-004", caseId: "hrc-004", candidateName: "Layla Mohammed", role: "UX Designer", documents: [{ type: "Passport", status: "verified" }, { type: "Emirates ID", status: "uploaded" }, { type: "Education Certificate", status: "pending" }, { type: "Visa", status: "pending" }], overallStatus: "partial" },
  { id: "doc-005", caseId: "hrc-013", candidateName: "Ananya Iyer", role: "Content Strategist", documents: [{ type: "Passport", status: "verified" }, { type: "Emirates ID", status: "verified" }, { type: "Education Certificate", status: "verified" }], overallStatus: "verified" },
];

export const hrTemplatesMockData = [
  {
    id: "tmpl-001",
    title: "Standard Offer Letter",
    category: "Offers",
    description: "Standard employment offer letter template with salary, benefits, and terms.",
    lastUpdated: "2026-01-15",
  },
  {
    id: "tmpl-002",
    title: "Health Insurance Policy",
    category: "Benefits",
    description: "Company health insurance coverage details including dependents and dental.",
    lastUpdated: "2026-02-01",
  },
  {
    id: "tmpl-003",
    title: "Leave Policy",
    category: "Policies",
    description: "Annual, sick, and parental leave entitlements by grade level.",
    lastUpdated: "2025-12-20",
  },
  {
    id: "tmpl-004",
    title: "Probation Guidelines",
    category: "Policies",
    description: "Probation period expectations, review process, and confirmation criteria.",
    lastUpdated: "2026-01-10",
  },
  {
    id: "tmpl-005",
    title: "Relocation Allowance",
    category: "Benefits",
    description: "Relocation package details for international hires including flights and housing.",
    lastUpdated: "2026-02-05",
  },
  {
    id: "tmpl-006",
    title: "Employee Referral Program",
    category: "Policies",
    description: "Referral bonus structure, eligibility, and payout timelines.",
    lastUpdated: "2025-11-30",
  },
];
