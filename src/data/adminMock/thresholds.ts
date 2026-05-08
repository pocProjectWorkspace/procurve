export interface BiasRule {
  id: string;
  name: string;
  type: string;
  threshold: number;
  enabled: boolean;
  description: string;
  lastUpdated: string;
}

function daysAgo(d: number) {
  const dt = new Date();
  dt.setDate(dt.getDate() - d);
  return dt.toISOString();
}

const ruleTypes = ["Gender Parity", "Age Neutrality", "Ethnicity Balance", "Disability Inclusion", "Education Bias", "Experience Cap", "Location Neutrality", "Language Fairness"];

export const initialBiasRules: BiasRule[] = [
  { id: "br1", name: "Gender Balance in Shortlist", type: "Gender Parity", threshold: 40, enabled: true, description: "Minimum 40% representation of any gender in shortlisted candidates", lastUpdated: daysAgo(2) },
  { id: "br2", name: "Age Discrimination Guard", type: "Age Neutrality", threshold: 85, enabled: true, description: "Flag scoring patterns correlated with candidate age > 85% confidence", lastUpdated: daysAgo(5) },
  { id: "br3", name: "University Prestige Limiter", type: "Education Bias", threshold: 20, enabled: true, description: "Cap university prestige weight to 20% of education score", lastUpdated: daysAgo(10) },
  { id: "br4", name: "Experience Over-weight Check", type: "Experience Cap", threshold: 30, enabled: true, description: "Prevent experience weight from exceeding 30% of total score", lastUpdated: daysAgo(3) },
  { id: "br5", name: "Nationality Blind Scoring", type: "Ethnicity Balance", threshold: 95, enabled: true, description: "Ensure nationality has <5% correlation with final scores", lastUpdated: daysAgo(1) },
  { id: "br6", name: "Disability Accommodation Flag", type: "Disability Inclusion", threshold: 100, enabled: true, description: "Flag any JD that lacks accommodation language", lastUpdated: daysAgo(7) },
  { id: "br7", name: "Location Preference Limiter", type: "Location Neutrality", threshold: 15, enabled: true, description: "Limit location preference impact to 15% of ranking", lastUpdated: daysAgo(4) },
  { id: "br8", name: "Language Requirement Audit", type: "Language Fairness", threshold: 90, enabled: true, description: "Audit roles requiring >2 languages for business justification", lastUpdated: daysAgo(8) },
  { id: "br9", name: "Gender Neutral JD Language", type: "Gender Parity", threshold: 95, enabled: true, description: "Flag JDs with gendered language (he/she, etc.)", lastUpdated: daysAgo(1) },
  { id: "br10", name: "Panel Diversity Check", type: "Gender Parity", threshold: 50, enabled: true, description: "Require mixed-gender interview panels", lastUpdated: daysAgo(6) },
  { id: "br11", name: "Salary Equity Monitor", type: "Gender Parity", threshold: 95, enabled: false, description: "Flag offer salary deviations >5% within same role", lastUpdated: daysAgo(14) },
  { id: "br12", name: "Overqualification Filter", type: "Experience Cap", threshold: 25, enabled: false, description: "Flag candidates scored lower due to overqualification", lastUpdated: daysAgo(20) },
  { id: "br13", name: "Name Anonymization", type: "Ethnicity Balance", threshold: 100, enabled: true, description: "Remove candidate names from initial screening stage", lastUpdated: daysAgo(2) },
  { id: "br14", name: "Photo Removal Policy", type: "Ethnicity Balance", threshold: 100, enabled: true, description: "Strip photos from CVs before panel review", lastUpdated: daysAgo(3) },
  { id: "br15", name: "Career Gap Neutrality", type: "Age Neutrality", threshold: 90, enabled: true, description: "Prevent penalizing candidates for career gaps >6 months", lastUpdated: daysAgo(5) },
  { id: "br16", name: "Referral Bias Guard", type: "Education Bias", threshold: 10, enabled: false, description: "Cap referral bonus impact on scoring to 10%", lastUpdated: daysAgo(30) },
  { id: "br17", name: "Veteran Status Protection", type: "Disability Inclusion", threshold: 100, enabled: true, description: "Ensure veteran status not negatively scored", lastUpdated: daysAgo(12) },
  { id: "br18", name: "Remote Work Equity", type: "Location Neutrality", threshold: 0, enabled: true, description: "Ensure remote candidates scored equally as onsite", lastUpdated: daysAgo(9) },
  { id: "br19", name: "Interview Time Fairness", type: "Age Neutrality", threshold: 80, enabled: false, description: "Flag if interview times correlate with candidate demographics", lastUpdated: daysAgo(25) },
  { id: "br20", name: "Skill Synonym Matching", type: "Language Fairness", threshold: 85, enabled: true, description: "Match equivalent skills described differently across languages", lastUpdated: daysAgo(4) },
  { id: "br21", name: "Part-time Bias Check", type: "Experience Cap", threshold: 50, enabled: true, description: "Ensure part-time experience valued proportionally", lastUpdated: daysAgo(11) },
  { id: "br22", name: "Visa Status Neutrality", type: "Location Neutrality", threshold: 100, enabled: true, description: "Prevent visa status from affecting scoring pre-offer", lastUpdated: daysAgo(6) },
  { id: "br23", name: "GPA Weight Limiter", type: "Education Bias", threshold: 10, enabled: false, description: "Cap GPA impact to 10% for roles with >3yr experience required", lastUpdated: daysAgo(18) },
  { id: "br24", name: "Accent Neutrality (Voice)", type: "Language Fairness", threshold: 95, enabled: true, description: "Ensure voice AI scoring is accent-neutral", lastUpdated: daysAgo(7) },
  { id: "br25", name: "Social Media Exclusion", type: "Ethnicity Balance", threshold: 100, enabled: true, description: "Exclude social media data from automated scoring", lastUpdated: daysAgo(3) },
];
