export interface RoleSkill {
  skill_name: string;
  category: "tech" | "soft";
  default_weight: number;
  default_proficiency: "Beginner" | "Intermediate" | "Advanced";
}

export const roleSkillLibrary: Record<string, RoleSkill[]> = {
  "Senior React Developer": [
    { skill_name: "React", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "TypeScript", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Next.js", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Redux / State Management", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Jest / Testing", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "HTML / CSS", category: "tech", default_weight: 7, default_proficiency: "Advanced" },
    { skill_name: "Performance Optimization", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "REST / GraphQL APIs", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "System Design (Frontend)", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Git / Version Control", category: "tech", default_weight: 6, default_proficiency: "Intermediate" },
    { skill_name: "Communication", category: "soft", default_weight: 7, default_proficiency: "Advanced" },
    { skill_name: "Problem Solving", category: "soft", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Team Collaboration", category: "soft", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Mentoring", category: "soft", default_weight: 6, default_proficiency: "Intermediate" },
    { skill_name: "Adaptability", category: "soft", default_weight: 6, default_proficiency: "Intermediate" },
  ],
  "Product Manager": [
    { skill_name: "Product Strategy", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Roadmapping", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Stakeholder Management", category: "soft", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Analytics & Metrics", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "User Research", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "PRD Writing", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Agile / Scrum", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Prioritization Frameworks", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Communication", category: "soft", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Data-driven Decision Making", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Leadership", category: "soft", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Negotiation", category: "soft", default_weight: 6, default_proficiency: "Intermediate" },
  ],
  "DevOps Engineer": [
    { skill_name: "AWS / Cloud", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Kubernetes", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Terraform / IaC", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "CI/CD Pipelines", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Linux Administration", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Monitoring & Observability", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Security Best Practices", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Docker", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "SRE Principles", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Incident Management", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Communication", category: "soft", default_weight: 6, default_proficiency: "Intermediate" },
    { skill_name: "Problem Solving", category: "soft", default_weight: 7, default_proficiency: "Advanced" },
  ],
  "UX Designer": [
    { skill_name: "Figma / Sketch", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "User Research", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Wireframing & Prototyping", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Design Systems", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Usability Testing", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Information Architecture", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Interaction Design", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Accessibility (WCAG)", category: "tech", default_weight: 6, default_proficiency: "Intermediate" },
    { skill_name: "Visual Design", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Empathy & Communication", category: "soft", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Presentation Skills", category: "soft", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Collaboration", category: "soft", default_weight: 7, default_proficiency: "Intermediate" },
  ],
  "Backend Engineer": [
    { skill_name: "Node.js", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Python", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "SQL / PostgreSQL", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "REST API Design", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Microservices Architecture", category: "tech", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Redis / Caching", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Message Queues (Kafka/RabbitMQ)", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Security & Auth", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "Docker / Containers", category: "tech", default_weight: 7, default_proficiency: "Intermediate" },
    { skill_name: "System Design", category: "tech", default_weight: 9, default_proficiency: "Advanced" },
    { skill_name: "Problem Solving", category: "soft", default_weight: 8, default_proficiency: "Advanced" },
    { skill_name: "Code Review & Mentoring", category: "soft", default_weight: 6, default_proficiency: "Intermediate" },
  ],
};

/** Find closest matching role from library */
export function findRoleSkills(roleTitle: string): RoleSkill[] {
  const lower = roleTitle.toLowerCase();
  // Exact match first
  for (const [key, skills] of Object.entries(roleSkillLibrary)) {
    if (key.toLowerCase() === lower) return skills;
  }
  // Partial match
  for (const [key, skills] of Object.entries(roleSkillLibrary)) {
    if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower)) return skills;
  }
  // Keyword match
  if (lower.includes("react") || lower.includes("frontend") || lower.includes("front-end")) return roleSkillLibrary["Senior React Developer"];
  if (lower.includes("product") || lower.includes("pm")) return roleSkillLibrary["Product Manager"];
  if (lower.includes("devops") || lower.includes("sre") || lower.includes("infrastructure")) return roleSkillLibrary["DevOps Engineer"];
  if (lower.includes("ux") || lower.includes("design") || lower.includes("ui")) return roleSkillLibrary["UX Designer"];
  if (lower.includes("backend") || lower.includes("back-end") || lower.includes("server")) return roleSkillLibrary["Backend Engineer"];
  // Default
  return roleSkillLibrary["Senior React Developer"];
}

export function getAllSkillNames(): string[] {
  const set = new Set<string>();
  for (const skills of Object.values(roleSkillLibrary)) {
    for (const s of skills) set.add(s.skill_name);
  }
  return Array.from(set).sort();
}
