/**
 * Shared formatting helpers used across all portal components.
 */

/** Title-case a status string: "pending_approval" → "Pending Approval" */
export function formatStatusLabel(status: string): string {
  if (!status) return "";
  return status
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase());
}

/** Map old tier labels to professional grading */
const tierLabelMap: Record<string, string> = {
  platinum: "Excellent Match",
  gold: "Good Match",
  silver: "Partial Match",
  unscored: "Low Match",
};

export function formatTierLabel(tier: string): string {
  return tierLabelMap[tier] || tier;
}

/** Tier CSS color tokens */
export const tierColors: Record<string, string> = {
  platinum: "text-accent",
  gold: "text-amber-500",
  silver: "text-muted-foreground",
  unscored: "text-muted-foreground",
  strong_match: "text-accent",
  good_match: "text-amber-500",
  partial_match: "text-muted-foreground",
  low_match: "text-muted-foreground",
};

export function getTierColor(tier: string): string {
  return tierColors[tier] || "text-foreground";
}
