// ── Recruiter Portal Mock Data ──

export interface RecruiterRequisition {
  id: string;
  title: string;
  department: string;
  status: "sourcing" | "interviewing" | "on_hold";
  candidates: number;
  createdAt: string;
  priority: "high" | "medium" | "low";
  owner: string;
}

export interface RecruiterCandidate {
  id: string;
  name: string;
  email: string;
  role: string;
  aiScore: number;
  mustHaveMatch: number;
  noticePeriod: string;
  stage: "screening" | "interview_1" | "interview_2" | "hr_round" | "offer" | "rejected";
  riskFlag?: string;
  missingInfo?: string;
  whatsappStatus?: "sent" | "delivered" | "replied" | "no_response";
  source: string;
  appliedAt: string;
  experience: string;
  salaryExpectation?: string;
  engagementScore: number;
  heatScore: number;
}

export interface RecruiterInterview {
  id: string;
  candidateName: string;
  role: string;
  scheduledAt: string;
  round: number;
  panel: string[];
  confirmed: boolean;
  calendarSynced: boolean;
  status: "scheduled" | "completed" | "overdue";
}

export interface AIInsight {
  id: string;
  type: "warning" | "alert" | "suggestion" | "info";
  title: string;
  description: string;
  action?: string;
}

// ── Seeded random ──

function seededRandom(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(99);
function pick<T>(arr: T[]): T { return arr[Math.floor(rand() * arr.length)]; }

// ── 7 Requisitions ──

export const recruiterRequisitions: RecruiterRequisition[] = [
  { id: "REQ-101", title: "Senior Backend Engineer", department: "Engineering", status: "sourcing", candidates: 28, createdAt: "2026-02-01", priority: "high", owner: "Arjun Mehta" },
  { id: "REQ-102", title: "React Frontend Developer", department: "Engineering", status: "interviewing", candidates: 22, createdAt: "2026-02-05", priority: "high", owner: "Arjun Mehta" },
  { id: "REQ-103", title: "DevOps Engineer", department: "Engineering", status: "interviewing", candidates: 12, createdAt: "2026-01-28", priority: "medium", owner: "Arjun Mehta" },
  { id: "REQ-107", title: "Sales Manager — Enterprise", department: "Sales", status: "sourcing", candidates: 15, createdAt: "2026-01-10", priority: "high", owner: "Omar Hassan" },
  { id: "REQ-109", title: "Product Manager", department: "Product", status: "interviewing", candidates: 10, createdAt: "2026-01-18", priority: "high", owner: "Priya Sharma" },
  { id: "REQ-105", title: "HR Business Partner", department: "Human Resources", status: "sourcing", candidates: 8, createdAt: "2026-01-15", priority: "medium", owner: "Nasreen FS" },
  { id: "REQ-111", title: "Financial Analyst", department: "Finance", status: "on_hold", candidates: 5, createdAt: "2026-01-12", priority: "low", owner: "Faisal Al-Rashid" },
];

// ── 100 Candidates ──

const firstNames = [
  "Emily","James","Fatima","Raj","Maria","Tom","Yuki","Ahmed","Sarah","Liam",
  "Sofia","Chen","Priya","Omar","Nina","David","Aisha","Carlos","Hannah","Wei",
  "Lina","Vikram","Eva","Tariq","Mei","Khalid","Anna","Suresh","Diana","Hassan",
  "Julia","Ravi","Elena","Faisal","Mika","Deepak","Laura","Noor","Alex","Hana",
  "Marco","Sana","Daniel","Amina","Leo","Zara","Arjun","Chloe","Ivan","Leila",
  "Nathan","Reem","Oscar","Tanya","Samir","Grace","Ali","Nadia","Ryan","Dina",
  "Felix","Mona","Kevin","Layla","Umar","Simone","Jay","Huda","Eric","Yasmin",
  "Peter","Salma","Bruce","Rana","Max","Iman","Sam","Zeina","Luke","Farah",
  "Hugo","Aya","Chris","Noura","Adam","Lara","Neil","Mariam","Jake","Ruqia",
  "Ethan","Lubna","Dan","Ghada","Theo","Hala","Finn","Dalal","Will","Asma",
];

const lastNames = [
  "Zhang","Wilson","Al-Hassan","Patel","Garcia","Anderson","Tanaka","Mohammed","Kim","O'Brien",
  "Petrov","Liu","Sharma","Hassan","Costa","Brown","Ali","Rodriguez","Mueller","Chen",
  "Novak","Kumar","Fischer","Al-Rashid","Sato","Ibrahim","Kowalski","Nair","Popov","Mansour",
  "Schneider","Iyer","Martinez","Al-Farsi","Yamamoto","Gupta","Williams","Al-Balushi","Thompson","Park",
  "Rossi","Malik","Taylor","Khalifa","Santos","Qureshi","Mehta","Laurent","Volkov","Haddad",
  "Edwards","Said","Lopes","Joshi","Khan","Bell","Hussain","Torres","Green","Abbas",
  "Wagner","Bhat","Clark","Hamdi","Nakamura","Pierre","Singh","Osman","Moore","Farouk",
  "Hoffman","Shah","White","Kareem","Stone","Rashid","Fox","Nasser","Reed","Sharif",
  "Lang","Amin","Wood","Youssef","Hunt","Darwish","Grant","Naji","Cole","Saleh",
  "Bauer","Hashim","Cross","Wael","Kirk","Issam","Roy","Raed","Wolf","Saeed",
];

const roles = ["Senior Backend Engineer","React Frontend Developer","DevOps Engineer","Sales Manager — Enterprise","Product Manager","HR Business Partner","Financial Analyst"];
const sources = ["LinkedIn","Indeed","Referral","Career Portal","Naukri","Bayt.com"];
const noticePeriods = ["Immediate","15 days","30 days","60 days","90 days"];
const missingFields = ["Notice Period","Salary Expectation","Work Authorization","Portfolio"];
const riskFlagOptions = ["Skill mismatch on must-have","Salary expectation 30% above budget","Short tenure history","No relevant industry experience","Overqualified for role"];

// Stage distribution: 30 screening, 25 R1, 15 R2, 10 HR, 5 offer, 15 rejected = 100
const stageDistribution: RecruiterCandidate["stage"][] = [
  ...Array(30).fill("screening" as const),
  ...Array(25).fill("interview_1" as const),
  ...Array(15).fill("interview_2" as const),
  ...Array(10).fill("hr_round" as const),
  ...Array(5).fill("offer" as const),
  ...Array(15).fill("rejected" as const),
];

// Shuffle stages with seeded random
for (let i = stageDistribution.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [stageDistribution[i], stageDistribution[j]] = [stageDistribution[j], stageDistribution[i]];
}

function generateRecruiterCandidates(): RecruiterCandidate[] {
  const candidates: RecruiterCandidate[] = [];
  const whatsappStatuses: (RecruiterCandidate["whatsappStatus"])[] = [
    ...Array(10).fill("sent" as const),
    ...Array(6).fill("replied" as const),
    ...Array(4).fill("no_response" as const),
  ];
  let whatsappIdx = 0;

  for (let i = 0; i < 100; i++) {
    const stage = stageDistribution[i];
    const aiScore = Math.floor(rand() * 40) + 55; // 55-95
    const mustHaveMatch = Math.floor(rand() * 35) + 60; // 60-95

    // 20% missing info
    const hasMissing = i < 20;
    const missingInfo = hasMissing ? pick(missingFields) : undefined;
    const whatsappStatus = hasMissing ? whatsappStatuses[whatsappIdx++ % whatsappStatuses.length] : undefined;

    // 10% risk flags
    const hasRisk = i >= 20 && i < 30;
    const riskFlag = hasRisk ? pick(riskFlagOptions) : undefined;

    const daysAgo = Math.floor(rand() * 45);
    const date = new Date(2026, 1, 18);
    date.setDate(date.getDate() - daysAgo);

    candidates.push({
      id: `RC${String(i + 1).padStart(3, "0")}`,
      name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
      email: `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@email.com`,
      role: pick(roles),
      aiScore,
      mustHaveMatch,
      noticePeriod: pick(noticePeriods),
      stage,
      riskFlag,
      missingInfo,
      whatsappStatus,
      source: pick(sources),
      appliedAt: date.toISOString().split("T")[0],
      experience: `${Math.floor(rand() * 12) + 1} years`,
      salaryExpectation: hasMissing && missingInfo === "Salary Expectation" ? undefined : `AED ${(Math.floor(rand() * 30) + 10) * 1000}`,
      engagementScore: Math.floor(rand() * 40) + 50,
      heatScore: Math.floor(rand() * 50) + 40,
    });
  }
  return candidates;
}

export const recruiterCandidates: RecruiterCandidate[] = generateRecruiterCandidates();

// ── Interviews ──

export const recruiterInterviews: RecruiterInterview[] = [
  // 12 scheduled (next 14 days)
  { id: "RI-001", candidateName: "Emily Zhang", role: "Senior Backend Engineer", scheduledAt: "2026-02-18T14:00", round: 2, panel: ["Sarah Kim","John Park"], confirmed: true, calendarSynced: true, status: "scheduled" },
  { id: "RI-002", candidateName: "James Wilson", role: "React Frontend Developer", scheduledAt: "2026-02-18T16:30", round: 1, panel: ["Sarah Kim"], confirmed: true, calendarSynced: true, status: "scheduled" },
  { id: "RI-003", candidateName: "Raj Patel", role: "DevOps Engineer", scheduledAt: "2026-02-19T10:00", round: 3, panel: ["Michael Torres"], confirmed: false, calendarSynced: true, status: "scheduled" },
  { id: "RI-004", candidateName: "Sofia Petrov", role: "Product Manager", scheduledAt: "2026-02-19T14:00", round: 1, panel: ["Priya Sharma","David Brown"], confirmed: true, calendarSynced: false, status: "scheduled" },
  { id: "RI-005", candidateName: "Ahmed Mohammed", role: "Sales Manager — Enterprise", scheduledAt: "2026-02-20T11:00", round: 1, panel: ["Omar Hassan"], confirmed: false, calendarSynced: true, status: "scheduled" },
  { id: "RI-006", candidateName: "Yuki Tanaka", role: "React Frontend Developer", scheduledAt: "2026-02-20T15:00", round: 2, panel: ["Anna Kowalski","Nina Costa"], confirmed: true, calendarSynced: true, status: "scheduled" },
  { id: "RI-007", candidateName: "Maria Garcia", role: "DevOps Engineer", scheduledAt: "2026-02-21T10:00", round: 1, panel: ["Michael Torres"], confirmed: true, calendarSynced: true, status: "scheduled" },
  { id: "RI-008", candidateName: "Chen Liu", role: "Senior Backend Engineer", scheduledAt: "2026-02-21T14:30", round: 1, panel: ["Sarah Kim"], confirmed: false, calendarSynced: false, status: "scheduled" },
  { id: "RI-009", candidateName: "Priya Sharma", role: "Financial Analyst", scheduledAt: "2026-02-24T11:00", round: 2, panel: ["David Brown"], confirmed: true, calendarSynced: true, status: "scheduled" },
  { id: "RI-010", candidateName: "Lina Novak", role: "HR Business Partner", scheduledAt: "2026-02-25T15:00", round: 1, panel: ["Nasreen FS"], confirmed: true, calendarSynced: true, status: "scheduled" },
  { id: "RI-011", candidateName: "Omar Hassan Jr", role: "Sales Manager — Enterprise", scheduledAt: "2026-02-26T10:00", round: 2, panel: ["Omar Hassan"], confirmed: false, calendarSynced: true, status: "scheduled" },
  { id: "RI-012", candidateName: "Vikram Kumar", role: "Senior Backend Engineer", scheduledAt: "2026-02-27T14:00", round: 1, panel: ["Sarah Kim"], confirmed: true, calendarSynced: true, status: "scheduled" },

  // 5 completed
  { id: "RI-013", candidateName: "Fatima Al-Hassan", role: "Senior Backend Engineer", scheduledAt: "2026-02-12T14:00", round: 1, panel: ["Sarah Kim"], confirmed: true, calendarSynced: true, status: "completed" },
  { id: "RI-014", candidateName: "Tom Anderson", role: "React Frontend Developer", scheduledAt: "2026-02-13T10:00", round: 1, panel: ["John Park"], confirmed: true, calendarSynced: true, status: "completed" },
  { id: "RI-015", candidateName: "Nina Costa", role: "Product Manager", scheduledAt: "2026-02-14T11:00", round: 2, panel: ["Priya Sharma"], confirmed: true, calendarSynced: true, status: "completed" },
  { id: "RI-016", candidateName: "David Brown", role: "DevOps Engineer", scheduledAt: "2026-02-15T14:00", round: 1, panel: ["Michael Torres"], confirmed: true, calendarSynced: true, status: "completed" },
  { id: "RI-017", candidateName: "Aisha Ali", role: "HR Business Partner", scheduledAt: "2026-02-16T10:00", round: 1, panel: ["Nasreen FS"], confirmed: true, calendarSynced: true, status: "completed" },

  // 3 overdue
  { id: "RI-018", candidateName: "Carlos Rodriguez", role: "Senior Backend Engineer", scheduledAt: "2026-02-10T10:00", round: 1, panel: [], confirmed: false, calendarSynced: false, status: "overdue" },
  { id: "RI-019", candidateName: "Hannah Mueller", role: "React Frontend Developer", scheduledAt: "2026-02-11T14:00", round: 1, panel: [], confirmed: false, calendarSynced: false, status: "overdue" },
  { id: "RI-020", candidateName: "Wei Chen", role: "Product Manager", scheduledAt: "2026-02-09T11:00", round: 2, panel: [], confirmed: false, calendarSynced: false, status: "overdue" },
];

// ── AI Insights ──

export const aiInsights: AIInsight[] = [
  { id: "AI-1", type: "warning", title: "Low shortlist quality for Backend role", description: "Only 3 of 28 candidates scored above 85%. Consider relaxing Docker requirement or widening sourcing channels.", action: "View Suggested Changes" },
  { id: "AI-2", type: "alert", title: "High rejection rate in Round 1", description: "42% of candidates are being rejected at Round 1. Panel feedback suggests JD skill weights may be misaligned.", action: "Auto-adjust weights" },
  { id: "AI-3", type: "alert", title: "3 strong candidates expiring soon", description: "Candidates RC004, RC012, RC031 have notice periods < 15 days and are in screening stage. Expedite their process.", action: "Fast-track candidates" },
  { id: "AI-4", type: "suggestion", title: "Recommend adjusting JD skill weight", description: "For DevOps Engineer, Terraform weight (7) may be too high for UAE market. Recommend reducing to 5 and increasing CI/CD to 9.", action: "View Suggested Changes" },
  { id: "AI-5", type: "info", title: "Smart duplicate detected", description: "Candidates RC045 and RC078 appear to be the same person with different email addresses. Review and merge.", action: "Review Duplicates" },
  { id: "AI-6", type: "warning", title: "Interview no-show prediction", description: "RC008 (Chen Liu) has a 65% predicted no-show risk based on engagement score and response patterns. Consider sending a reminder.", action: "Send Reminder" },
];

// ── Daily Tasks ──

export const recruiterDailyTasks = [
  { id: "RT-1", title: "Review 8 new applicants for Backend Engineer", priority: "high" as const, done: false },
  { id: "RT-2", title: "Follow up with 3 candidates pending WhatsApp response", priority: "high" as const, done: false },
  { id: "RT-3", title: "Schedule 2 Round 2 interviews for Frontend Developer", priority: "medium" as const, done: false },
  { id: "RT-4", title: "Review HR feedback for DevOps shortlist", priority: "medium" as const, done: false },
  { id: "RT-5", title: "Update JD for Sales Manager based on market insights", priority: "low" as const, done: false },
  { id: "RT-6", title: "Send onboarding docs to 2 offer-stage candidates", priority: "medium" as const, done: true },
  { id: "RT-7", title: "Sync with panel on upcoming Product Manager interviews", priority: "low" as const, done: false },
];

// ── Pipeline summary stats ──

export const recruiterPipelineStats = {
  screening: recruiterCandidates.filter(c => c.stage === "screening").length,
  interview_1: recruiterCandidates.filter(c => c.stage === "interview_1").length,
  interview_2: recruiterCandidates.filter(c => c.stage === "interview_2").length,
  hr_round: recruiterCandidates.filter(c => c.stage === "hr_round").length,
  offer: recruiterCandidates.filter(c => c.stage === "offer").length,
  rejected: recruiterCandidates.filter(c => c.stage === "rejected").length,
};

export const recruiterKPIs = {
  openRequisitions: 7,
  activeCandidates: recruiterCandidates.filter(c => c.stage !== "rejected").length,
  aiShortlisted: recruiterCandidates.filter(c => c.aiScore >= 75).length,
  interviewsThisWeek: recruiterInterviews.filter(i => i.status === "scheduled").length,
  overdueScheduling: recruiterInterviews.filter(i => i.status === "overdue").length,
  threshold: 75,
};
