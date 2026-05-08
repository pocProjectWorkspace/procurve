// ── Candidate Detail Mock Data for Recruiter View ──

import { recruiterCandidates, type RecruiterCandidate } from "./recruiterMockData";

export interface CandidateAIExplanation {
  summary: string;
  skillsMatch: { percentage: number; matched: string[]; missing: string[] };
  experienceRelevance: { years: number; required: number; score: number };
  roleSimilarity: number;
  keywordMatch: string[];
  educationHighlights: string[];
  riskExplanation: string;
  formula: { skills: number; experience: number; roleSimilarity: number; mustHaveKeywords: number; other: number };
  whyShortlisted: string[];
}

export interface CandidateInterview {
  id: string;
  date: string;
  time: string;
  round: number;
  roundName: string;
  interviewer: string;
  status: "scheduled" | "completed" | "cancelled";
  notes?: string;
  score?: number;
}

export interface CandidateAssessment {
  id: string;
  type: "jd_questions" | "cv_questions" | "psychometric";
  title: string;
  score: number;
  maxScore: number;
  summary: string;
  strengths: string[];
  improvements: string[];
}

export interface CandidateDocument {
  id: string;
  name: string;
  type: "resume" | "cover_letter" | "certificate" | "other";
  uploadedAt: string;
  size: string;
}

export interface CandidateDetail {
  candidate: RecruiterCandidate;
  phone: string;
  location: string;
  experienceSummary: string;
  topSkills: string[];
  aiExplanation: CandidateAIExplanation;
  interviews: CandidateInterview[];
  assessments: CandidateAssessment[];
  documents: CandidateDocument[];
  heatScoreExplanation: { engagement: number; skillDensity: number; resumeClarity: number };
}

const skillSets: Record<string, string[]> = {
  "Senior Backend Engineer": ["Node.js", "TypeScript", "PostgreSQL", "Docker", "AWS", "REST APIs", "GraphQL", "Redis"],
  "React Frontend Developer": ["React", "TypeScript", "Tailwind CSS", "Next.js", "Redux", "Jest", "Figma"],
  "DevOps Engineer": ["Terraform", "Kubernetes", "CI/CD", "AWS", "Docker", "Linux", "Prometheus"],
  "Sales Manager — Enterprise": ["Enterprise Sales", "CRM", "Negotiation", "Pipeline Management", "B2B"],
  "Product Manager": ["Roadmapping", "Agile", "Data Analysis", "User Research", "Stakeholder Management"],
  "HR Business Partner": ["Employee Relations", "Talent Management", "HRIS", "Compliance", "Performance Management"],
  "Financial Analyst": ["Financial Modeling", "Excel", "SAP", "Budgeting", "Forecasting", "Data Visualization"],
};

const locations = ["Dubai, UAE", "Abu Dhabi, UAE", "Sharjah, UAE", "Remote", "Bangalore, India", "London, UK", "Cairo, Egypt"];

function seededRand(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

export function getCandidateDetail(candidateId: string): CandidateDetail | null {
  const candidate = recruiterCandidates.find(c => c.id === candidateId);
  if (!candidate) return null;

  const idx = parseInt(candidateId.replace("RC", ""), 10);
  const rand = seededRand(idx * 37);
  const skills = skillSets[candidate.role] || skillSets["Senior Backend Engineer"];
  const matchedCount = Math.max(3, Math.floor(skills.length * candidate.mustHaveMatch / 100));
  const matched = skills.slice(0, matchedCount);
  const missing = skills.slice(matchedCount);

  const expYears = parseInt(candidate.experience);
  const requiredYears = Math.max(3, Math.floor(rand() * 5) + 3);

  const skillsScore = Math.round(candidate.aiScore * 0.4);
  const expScore = Math.round(candidate.aiScore * 0.25);
  const roleSimScore = Math.round(candidate.aiScore * 0.15);
  const keywordScore = Math.round(candidate.aiScore * 0.1);
  const otherScore = candidate.aiScore - skillsScore - expScore - roleSimScore - keywordScore;

  const aiExplanation: CandidateAIExplanation = {
    summary: `${candidate.name} demonstrates strong alignment with the ${candidate.role} role. ${matchedCount}/${skills.length} required skills matched with ${expYears} years of relevant experience.`,
    skillsMatch: { percentage: candidate.mustHaveMatch, matched, missing },
    experienceRelevance: { years: expYears, required: requiredYears, score: Math.min(100, Math.round((expYears / requiredYears) * 100)) },
    roleSimilarity: Math.floor(rand() * 20) + 70,
    keywordMatch: matched.slice(0, 4),
    educationHighlights: ["B.Tech Computer Science", expYears > 5 ? "AWS Certified Solutions Architect" : "Certified Scrum Master"],
    riskExplanation: candidate.riskFlag || "No significant risks identified. Candidate profile is consistent and verified.",
    formula: { skills: skillsScore, experience: expScore, roleSimilarity: roleSimScore, mustHaveKeywords: keywordScore, other: otherScore },
    whyShortlisted: [
      `${matchedCount}/${skills.length} required skills matched`,
      `${expYears} years relevant experience`,
      `Strong ${matched[0]} & ${matched[1] || matched[0]} expertise`,
      candidate.riskFlag ? "Minor risk flagged — monitor" : "No risk flags detected",
      `Notice period: ${candidate.noticePeriod}`,
    ],
  };

  const interviews: CandidateInterview[] = [];
  if (candidate.stage !== "screening") {
    interviews.push({
      id: `INT-${idx}-1`, date: "2026-02-12", time: "14:00", round: 1,
      roundName: "Technical Screen", interviewer: "Sarah Kim",
      status: "completed", notes: "Strong technical fundamentals", score: Math.floor(rand() * 20) + 75,
    });
  }
  if (["interview_2", "hr_round", "offer"].includes(candidate.stage)) {
    interviews.push({
      id: `INT-${idx}-2`, date: "2026-02-18", time: "10:30", round: 2,
      roundName: "System Design", interviewer: "John Park",
      status: candidate.stage === "interview_2" ? "scheduled" : "completed",
      notes: candidate.stage !== "interview_2" ? "Good system design approach" : undefined,
      score: candidate.stage !== "interview_2" ? Math.floor(rand() * 15) + 80 : undefined,
    });
  }

  const assessments: CandidateAssessment[] = [
    {
      id: `ASM-${idx}-1`, type: "jd_questions", title: "JD Skill Assessment",
      score: Math.floor(rand() * 20) + 70, maxScore: 100,
      summary: "Candidate answered role-specific questions with good depth.",
      strengths: [`Strong ${matched[0]} knowledge`, "Clear communication", "Practical examples"],
      improvements: missing.length > 0 ? [`Needs improvement in ${missing[0]}`] : ["Minor gaps in advanced concepts"],
    },
    {
      id: `ASM-${idx}-2`, type: "cv_questions", title: "CV Verification Questions",
      score: Math.floor(rand() * 10) + 85, maxScore: 100,
      summary: "Resume claims verified through targeted questioning.",
      strengths: ["Consistent career narrative", "Verified project contributions"],
      improvements: ["Could provide more quantifiable achievements"],
    },
  ];

  const documents: CandidateDocument[] = [
    { id: `DOC-${idx}-1`, name: `${candidate.name.replace(/\s/g, "_")}_Resume.pdf`, type: "resume", uploadedAt: candidate.appliedAt, size: "245 KB" },
    { id: `DOC-${idx}-2`, name: `Cover_Letter.pdf`, type: "cover_letter", uploadedAt: candidate.appliedAt, size: "120 KB" },
  ];
  if (rand() > 0.5) {
    documents.push({ id: `DOC-${idx}-3`, name: `AWS_Certificate.pdf`, type: "certificate", uploadedAt: "2025-11-15", size: "890 KB" });
  }

  return {
    candidate,
    phone: `+971 5${Math.floor(rand() * 9)}${Math.floor(rand() * 10000000).toString().padStart(7, "0")}`,
    location: locations[idx % locations.length],
    experienceSummary: `${expYears} years of experience in ${candidate.role.toLowerCase()} roles across enterprise and startup environments. Previously at top-tier companies with focus on ${matched.slice(0, 3).join(", ")}.`,
    topSkills: matched,
    aiExplanation,
    interviews,
    assessments,
    documents,
    heatScoreExplanation: {
      engagement: Math.floor(rand() * 30) + 60,
      skillDensity: Math.floor(rand() * 25) + 65,
      resumeClarity: Math.floor(rand() * 20) + 70,
    },
  };
}
