// src/lib/entities/score.ts

import { EntityFingerprint } from "./fingerprint";

/**
 * Smart Money Score (0-100)
 *
 * Weighted system based on:
 * - Profitability (implied by dip-buying vs chasing)
 * - Predictiveness (accumulation bias alignment with market)
 * - Timeliness (dip buyer score)
 * - Liquidity preference (institutional vs retail)
 * - Market impact (whale vs institution)
 * - Funding sensitivity (derivatives awareness)
 */
export function computeSmartMoneyScore(fp: EntityFingerprint): number {
  let score = 50; // Base score

  // 1. Accumulation Bias (+/- 20 points)
  // Positive bias (buying) is smart money in bull markets
  score += fp.accumulationBias * 20;

  // 2. Dip Buyer Score (+10 points)
  // Buying dips is smarter than chasing
  score += fp.dipBuyerScore * 10;

  // 3. Chase Score (-10 points)
  // Chasing breakouts is retail behavior
  score -= fp.chaseScore * 10;

  // 4. Liquidity Preference (+10 points for high)
  if (fp.liquidityPreference === "high") score += 10;
  else if (fp.liquidityPreference === "medium") score += 5;

  // 5. Position Size Signature (+15 for whale, +10 for institution)
  if (fp.positionSizeSignature === "whale") score += 15;
  else if (fp.positionSizeSignature === "institution") score += 10;

  // 6. Market Impact (+5 for high impact = serious player)
  if (fp.marketImpact === "high") score += 5;
  else if (fp.marketImpact === "moderate") score += 3;

  // 7. Funding Sensitivity (+5 points for derivatives awareness)
  score += fp.fundingSensitivity * 5;

  // 8. Activity Pattern (+5 for consistent 24/7 trading)
  if (fp.activityPattern === "24/7") score += 5;

  // Clamp to 0-100 range
  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Returns a human-readable tier based on score
 */
export function getScoreTier(score: number): {
  tier: string;
  color: string;
  description: string;
} {
  if (score >= 85) {
    return {
      tier: "Elite",
      color: "#00D4FF", // cyan
      description: "Top-tier smart money with consistent alpha generation",
    };
  }
  if (score >= 70) {
    return {
      tier: "Institutional",
      color: "#00FF99", // mint green
      description: "Professional-grade positioning and execution",
    };
  }
  if (score >= 55) {
    return {
      tier: "Informed",
      color: "#FFA500", // orange
      description: "Above-average market awareness",
    };
  }
  if (score >= 40) {
    return {
      tier: "Neutral",
      color: "#888888", // gray
      description: "Mixed signals, no clear edge",
    };
  }
  return {
    tier: "Retail",
    color: "#FF3366", // red
    description: "High-risk behavior patterns",
  };
}
