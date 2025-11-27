// src/lib/entities/fingerprint.ts

import { EntityFlow } from "./getEntityFlows";

export type EntityFingerprint = {
  accumulationBias: number; // -1 sell-heavy, +1 buy-heavy
  fundingSensitivity: number; // 0–1
  liquidityPreference: "high" | "medium" | "low";
  dipBuyerScore: number; // 0–1 (higher = buys dips more)
  chaseScore: number; // 0–1 (higher = chases breakouts)
  marketImpact: "low" | "moderate" | "high";
  positionSizeSignature: "whale" | "institution" | "retail";
  activityPattern: "24/7" | "us-hours" | "asia-hours" | "sporadic";
};

/**
 * Analyzes entity flows to build a behavioral fingerprint.
 * This is your competitive moat - pattern recognition on whale behavior.
 */
export function buildFingerprint(flows: EntityFlow[]): EntityFingerprint {
  if (flows.length === 0) {
    return getDefaultFingerprint();
  }

  // 1. Accumulation Bias
  const buySum = flows
    .filter((f) => f.direction === "in")
    .reduce((a, b) => a + b.sizeUsd, 0);

  const sellSum = flows
    .filter((f) => f.direction === "out")
    .reduce((a, b) => a + b.sizeUsd, 0);

  const accumulationBias =
    buySum + sellSum > 0 ? (buySum - sellSum) / (buySum + sellSum) : 0;

  // 2. Dip Buyer Score
  // Measures if entity buys when price is below recent average
  const dipBuyerScore = calculateDipBuyerScore(flows);

  // 3. Chase Score
  // Measures if entity buys after sharp price increases
  const chaseScore = calculateChaseScore(flows);

  // 4. Market Impact
  const totalVolume = buySum + sellSum;
  const marketImpact: "low" | "moderate" | "high" =
    totalVolume > 10_000_000 ? "high" : totalVolume > 2_000_000 ? "moderate" : "low";

  // 5. Liquidity Preference
  const avgTradeSize = totalVolume / flows.length;
  const liquidityPreference: "high" | "medium" | "low" =
    avgTradeSize > 1_000_000 ? "high" : avgTradeSize > 250_000 ? "medium" : "low";

  // 6. Position Size Signature
  const positionSizeSignature: "whale" | "institution" | "retail" =
    totalVolume > 50_000_000
      ? "whale"
      : totalVolume > 5_000_000
      ? "institution"
      : "retail";

  // 7. Activity Pattern (simplified - would analyze timestamps in production)
  const activityPattern: "24/7" | "us-hours" | "asia-hours" | "sporadic" =
    flows.length > 10 ? "24/7" : "sporadic";

  // 8. Funding Sensitivity (mock - would correlate with funding rate data)
  const fundingSensitivity = 0.65;

  return {
    accumulationBias,
    fundingSensitivity,
    liquidityPreference,
    dipBuyerScore,
    chaseScore,
    marketImpact,
    positionSizeSignature,
    activityPattern,
  };
}

function calculateDipBuyerScore(flows: EntityFlow[]): number {
  const buys = flows.filter((f) => f.direction === "in" && f.priceAtTime);

  if (buys.length === 0) return 0.5;

  const prices = buys.map((b) => b.priceAtTime!);
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

  // Count how many buys were below average price
  const dipBuys = buys.filter((b) => b.priceAtTime! < avgPrice).length;

  return dipBuys / buys.length;
}

function calculateChaseScore(flows: EntityFlow[]): number {
  const buys = flows.filter((f) => f.direction === "in" && f.priceAtTime);

  if (buys.length === 0) return 0.5;

  const prices = buys.map((b) => b.priceAtTime!);
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

  // Count how many buys were above average price
  const chaseBuys = buys.filter((b) => b.priceAtTime! > avgPrice).length;

  return chaseBuys / buys.length;
}

function getDefaultFingerprint(): EntityFingerprint {
  return {
    accumulationBias: 0,
    fundingSensitivity: 0.5,
    liquidityPreference: "medium",
    dipBuyerScore: 0.5,
    chaseScore: 0.5,
    marketImpact: "low",
    positionSizeSignature: "retail",
    activityPattern: "sporadic",
  };
}
