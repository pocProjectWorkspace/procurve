export interface ModelConfig {
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

export const providerOptions = ["OpenAI", "Anthropic", "Azure", "Google"];
export const modelOptions: Record<string, string[]> = {
  OpenAI: ["gpt-4.1", "gpt-4o-mini", "gpt-4o", "gpt-3.5-turbo"],
  Anthropic: ["claude-sonnet-4-20250514", "claude-3.5-haiku", "claude-3-opus"],
  Azure: ["gpt-4-turbo", "gpt-4-32k", "gpt-35-turbo"],
  Google: ["gemini-2.5-pro", "gemini-2.5-flash", "gemini-pro"],
};

export const initialModelConfig: ModelConfig = {
  provider: "OpenAI",
  model: "gpt-4.1",
  temperature: 0.7,
  maxTokens: 4096,
};

export interface ScoringWeights {
  skills: number;
  experience: number;
  communication: number;
  culture: number;
  leadership: number;
}

export const initialScoringWeights: ScoringWeights = {
  skills: 30,
  experience: 25,
  communication: 20,
  culture: 15,
  leadership: 10,
};

export interface ComplianceToggles {
  biasShieldEnabled: boolean;
  piiMaskingEnabled: boolean;
  fairnessThreshold: number;
  autoRedactPII: boolean;
  auditAIDecisions: boolean;
}

export const initialComplianceToggles: ComplianceToggles = {
  biasShieldEnabled: true,
  piiMaskingEnabled: true,
  fairnessThreshold: 80,
  autoRedactPII: false,
  auditAIDecisions: true,
};

export const featureUsage = [
  { feature: "JD Generator", calls: 1284, tokens: 892_400, cost: 12.48, avgLatency: 2340 },
  { feature: "CV Parser", calls: 3412, tokens: 2_140_000, cost: 29.96, avgLatency: 1890 },
  { feature: "Interview Bot", calls: 876, tokens: 1_560_000, cost: 21.84, avgLatency: 3120 },
  { feature: "Scoring Engine", calls: 4210, tokens: 980_000, cost: 13.72, avgLatency: 890 },
  { feature: "Bias Detector", calls: 2100, tokens: 420_000, cost: 5.88, avgLatency: 650 },
  { feature: "Offer Generator", calls: 312, tokens: 186_000, cost: 2.60, avgLatency: 1450 },
];
