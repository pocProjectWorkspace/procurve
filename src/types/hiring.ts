export type Persona = 
  | "requirement_owner"
  | "hr_head"
  | "recruiter"
  | "panel"
  | "hr_team"
  | "candidate"
  | "admin";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  persona: Persona;
  department?: string;
}

export const personaLabels: Record<Persona, string> = {
  requirement_owner: "Requirement Owner",
  hr_head: "HR Head",
  recruiter: "Recruiter",
  panel: "Interview Panel",
  hr_team: "HR Team",
  candidate: "Candidate",
  admin: "Admin",
};

export const personaColors: Record<Persona, string> = {
  requirement_owner: "bg-primary",
  hr_head: "bg-accent",
  recruiter: "bg-teal",
  panel: "bg-gold",
  hr_team: "bg-platinum",
  candidate: "bg-silver",
  admin: "bg-destructive",
};

export interface Requisition {
  id: string;
  title: string;
  department: string;
  status: "draft" | "pending_approval" | "approved" | "sourcing" | "interviewing" | "closed";
  owner: string;
  createdAt: string;
  skills: Skill[];
  rounds: number;
  budget: string;
  candidates: number;
}

export interface Skill {
  name: string;
  weight: number;
  mustHave: boolean;
}

export interface CandidateRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  score: number;
  tier: "platinum" | "gold" | "silver" | "unscored";
  stage: "applied" | "screened" | "interview_1" | "interview_2" | "hr_round" | "offer" | "hired" | "rejected";
  source: string;
  appliedAt: string;
  noticePeriod?: string;
  experience: string;
}

export interface InterviewSlot {
  id: string;
  candidateName: string;
  role: string;
  time: string;
  round: number;
  panelMembers: string[];
  status: "scheduled" | "in_progress" | "completed";
}
