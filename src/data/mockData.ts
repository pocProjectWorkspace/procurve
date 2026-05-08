import { Requisition, CandidateRecord, InterviewSlot } from "@/types/hiring";

// ── Jobs / Requisitions ──

export const mockRequisitions: Requisition[] = [
  {
    id: "REQ-001", title: "Senior React Developer", department: "Engineering",
    status: "sourcing", owner: "Arjun Mehta", createdAt: "2026-02-10",
    skills: [
      { name: "React", weight: 9, mustHave: true },
      { name: "TypeScript", weight: 8, mustHave: true },
      { name: "Node.js", weight: 6, mustHave: false },
      { name: "System Design", weight: 7, mustHave: false },
    ],
    rounds: 3, budget: "$120K - $160K", candidates: 24,
  },
  {
    id: "REQ-002", title: "Product Manager", department: "Product",
    status: "pending_approval", owner: "Arjun Mehta", createdAt: "2026-02-14",
    skills: [
      { name: "Product Strategy", weight: 9, mustHave: true },
      { name: "Data Analysis", weight: 7, mustHave: false },
      { name: "Agile", weight: 6, mustHave: false },
    ],
    rounds: 2, budget: "$130K - $170K", candidates: 0,
  },
  {
    id: "REQ-003", title: "DevOps Engineer", department: "Infrastructure",
    status: "interviewing", owner: "Arjun Mehta", createdAt: "2026-02-01",
    skills: [
      { name: "AWS", weight: 9, mustHave: true },
      { name: "Kubernetes", weight: 8, mustHave: true },
      { name: "Terraform", weight: 7, mustHave: false },
      { name: "CI/CD", weight: 8, mustHave: true },
    ],
    rounds: 3, budget: "$110K - $150K", candidates: 12,
  },
  {
    id: "REQ-004", title: "UX Designer", department: "Design",
    status: "approved", owner: "Arjun Mehta", createdAt: "2026-02-12",
    skills: [
      { name: "Figma", weight: 9, mustHave: true },
      { name: "User Research", weight: 8, mustHave: true },
      { name: "Prototyping", weight: 7, mustHave: false },
    ],
    rounds: 2, budget: "$90K - $120K", candidates: 8,
  },
  {
    id: "REQ-005", title: "Data Analyst", department: "Analytics",
    status: "sourcing", owner: "Priya Sharma", createdAt: "2026-01-28",
    skills: [
      { name: "SQL", weight: 9, mustHave: true },
      { name: "Python", weight: 8, mustHave: true },
      { name: "Tableau", weight: 7, mustHave: false },
      { name: "Statistics", weight: 6, mustHave: false },
    ],
    rounds: 2, budget: "$80K - $110K", candidates: 18,
  },
  {
    id: "REQ-006", title: "Sales Executive", department: "Sales",
    status: "interviewing", owner: "Omar Hassan", createdAt: "2026-01-20",
    skills: [
      { name: "B2B Sales", weight: 9, mustHave: true },
      { name: "CRM Tools", weight: 7, mustHave: false },
      { name: "Negotiation", weight: 8, mustHave: true },
    ],
    rounds: 2, budget: "$70K - $100K", candidates: 15,
  },
  {
    id: "REQ-007", title: "HR Executive", department: "Human Resources",
    status: "approved", owner: "Nasreen FS", createdAt: "2026-02-05",
    skills: [
      { name: "Recruitment", weight: 9, mustHave: true },
      { name: "Employee Relations", weight: 8, mustHave: true },
      { name: "HRIS", weight: 6, mustHave: false },
    ],
    rounds: 2, budget: "$60K - $85K", candidates: 10,
  },
];

// ── 100 Candidates ──

const firstNames = [
  "Emily", "James", "Fatima", "Raj", "Maria", "Tom", "Yuki", "Ahmed", "Sarah", "Liam",
  "Sofia", "Chen", "Priya", "Omar", "Nina", "David", "Aisha", "Carlos", "Hannah", "Wei",
  "Lina", "Vikram", "Eva", "Tariq", "Mei", "Khalid", "Anna", "Suresh", "Diana", "Hassan",
  "Julia", "Ravi", "Elena", "Faisal", "Mika", "Deepak", "Laura", "Noor", "Alex", "Hana",
  "Marco", "Sana", "Daniel", "Amina", "Leo", "Zara", "Arjun", "Chloe", "Ivan", "Leila",
  "Nathan", "Reem", "Oscar", "Tanya", "Samir", "Grace", "Ali", "Nadia", "Ryan", "Dina",
  "Felix", "Mona", "Kevin", "Layla", "Umar", "Simone", "Jay", "Huda", "Eric", "Yasmin",
  "Peter", "Salma", "Bruce", "Rana", "Max", "Iman", "Sam", "Zeina", "Luke", "Farah",
  "Hugo", "Aya", "Chris", "Noura", "Adam", "Lara", "Neil", "Mariam", "Jake", "Ruqia",
  "Ethan", "Lubna", "Dan", "Ghada", "Theo", "Hala", "Finn", "Dalal", "Will", "Asma",
];

const lastNames = [
  "Zhang", "Wilson", "Al-Hassan", "Patel", "Garcia", "Anderson", "Tanaka", "Mohammed", "Kim", "O'Brien",
  "Petrov", "Liu", "Sharma", "Hassan", "Costa", "Brown", "Ali", "Rodriguez", "Mueller", "Chen",
  "Novak", "Kumar", "Fischer", "Al-Rashid", "Sato", "Ibrahim", "Kowalski", "Nair", "Popov", "Mansour",
  "Schneider", "Iyer", "Martinez", "Al-Farsi", "Yamamoto", "Gupta", "Williams", "Al-Balushi", "Thompson", "Park",
  "Rossi", "Malik", "Taylor", "Khalifa", "Santos", "Qureshi", "Mehta", "Laurent", "Volkov", "Haddad",
  "Edwards", "Said", "Lopes", "Joshi", "Khan", "Bell", "Hussain", "Torres", "Green", "Abbas",
  "Wagner", "Bhat", "Clark", "Hamdi", "Nakamura", "Pierre", "Singh", "Osman", "Moore", "Farouk",
  "Hoffman", "Shah", "White", "Kareem", "Stone", "Rashid", "Fox", "Nasser", "Reed", "Sharif",
  "Lang", "Amin", "Wood", "Youssef", "Hunt", "Darwish", "Grant", "Naji", "Cole", "Saleh",
  "Bauer", "Hashim", "Cross", "Wael", "Kirk", "Issam", "Roy", "Raed", "Wolf", "Saeed",
];

const locations = ["Dubai, UAE", "Abu Dhabi, UAE", "Mumbai, India", "Bangalore, India", "Manila, Philippines", "Cairo, Egypt", "Riyadh, Saudi Arabia", "London, UK", "New York, USA", "Singapore"];
const roles = ["Senior React Developer", "DevOps Engineer", "UX Designer", "Data Analyst", "Sales Executive", "HR Executive", "Product Manager"];
const sources = ["LinkedIn", "Indeed", "Referral", "Career Portal", "Naukri", "Bayt.com"];
const stages: CandidateRecord["stage"][] = ["applied", "screened", "interview_1", "interview_2", "hr_round", "offer", "hired", "rejected"];
const tiers: CandidateRecord["tier"][] = ["platinum", "gold", "silver", "unscored"];
const noticePeriods = ["Immediate", "15 days", "30 days", "60 days", "90 days"];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function generateCandidates(count: number): CandidateRecord[] {
  const candidates: CandidateRecord[] = [];
  for (let i = 0; i < count; i++) {
    const score = Math.floor(rand() * 60) + 40;
    const tier: CandidateRecord["tier"] = score >= 90 ? "platinum" : score >= 75 ? "gold" : score >= 60 ? "silver" : "unscored";
    // Stage distribution: 25% screening, 30% int1, 20% int2, 10% hr, 10% offer, 5% rejected
    const stageRoll = rand();
    const stage: CandidateRecord["stage"] =
      stageRoll < 0.10 ? "applied" :
      stageRoll < 0.35 ? "screened" :
      stageRoll < 0.55 ? "interview_1" :
      stageRoll < 0.70 ? "interview_2" :
      stageRoll < 0.80 ? "hr_round" :
      stageRoll < 0.90 ? "offer" :
      stageRoll < 0.95 ? "hired" : "rejected";

    const daysAgo = Math.floor(rand() * 60);
    const date = new Date(2026, 1, 18);
    date.setDate(date.getDate() - daysAgo);

    candidates.push({
      id: `C${String(i + 1).padStart(3, "0")}`,
      name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
      email: `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@email.com`,
      role: pick(roles),
      score,
      tier,
      stage,
      source: pick(sources),
      appliedAt: date.toISOString().split("T")[0],
      experience: `${Math.floor(rand() * 12) + 1} years`,
      noticePeriod: rand() > 0.3 ? pick(noticePeriods) : undefined,
    });
  }
  return candidates;
}

export const mockCandidates: CandidateRecord[] = generateCandidates(100);

// ── Interviews ──

export const mockInterviews: InterviewSlot[] = [
  { id: "INT-001", candidateName: "Emily Zhang", role: "Sr. React Developer", time: "Today, 2:00 PM", round: 2, panelMembers: ["Sarah Kim", "John Park"], status: "scheduled" },
  { id: "INT-002", candidateName: "James Wilson", role: "Sr. React Developer", time: "Today, 4:30 PM", round: 1, panelMembers: ["Sarah Kim"], status: "scheduled" },
  { id: "INT-003", candidateName: "Raj Patel", role: "DevOps Engineer", time: "Tomorrow, 10:00 AM", round: 3, panelMembers: ["Michael Torres"], status: "scheduled" },
  { id: "INT-004", candidateName: "Sofia Petrov", role: "Data Analyst", time: "Tomorrow, 2:00 PM", round: 1, panelMembers: ["Priya Sharma", "David Brown"], status: "scheduled" },
  { id: "INT-005", candidateName: "Ahmed Mohammed", role: "Sales Executive", time: "Wed, 11:00 AM", round: 1, panelMembers: ["Omar Hassan"], status: "scheduled" },
  { id: "INT-006", candidateName: "Yuki Tanaka", role: "UX Designer", time: "Wed, 3:00 PM", round: 2, panelMembers: ["Anna Kowalski", "Nina Costa"], status: "scheduled" },
  { id: "INT-007", candidateName: "Maria Garcia", role: "DevOps Engineer", time: "Thu, 10:00 AM", round: 1, panelMembers: ["Michael Torres"], status: "scheduled" },
  { id: "INT-008", candidateName: "Chen Liu", role: "Sr. React Developer", time: "Thu, 2:30 PM", round: 1, panelMembers: ["Sarah Kim"], status: "scheduled" },
  { id: "INT-009", candidateName: "Priya Sharma", role: "Data Analyst", time: "Fri, 11:00 AM", round: 2, panelMembers: ["David Brown"], status: "scheduled" },
  { id: "INT-010", candidateName: "Lina Novak", role: "HR Executive", time: "Fri, 3:00 PM", round: 1, panelMembers: ["Nasreen FS"], status: "scheduled" },
  // Completed
  { id: "INT-011", candidateName: "Fatima Al-Hassan", role: "Sr. React Developer", time: "Last Mon, 2:00 PM", round: 1, panelMembers: ["Sarah Kim"], status: "completed" },
  { id: "INT-012", candidateName: "Tom Anderson", role: "Sr. React Developer", time: "Last Tue, 10:00 AM", round: 1, panelMembers: ["John Park"], status: "completed" },
];

// ── Stats ──

export const statsData = {
  openRequisitions: 7,
  activeCandidates: 100,
  interviewsThisWeek: 12,
  avgTimeToHire: "18 days",
  aiScreened: 256,
  shortlisted: 68,
  offersPending: 4,
  hiredThisMonth: 5,
};
