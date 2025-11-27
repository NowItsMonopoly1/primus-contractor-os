// src/lib/entities/getEntityTimeline.ts

import { EntityFlow } from "./getEntityFlows";

export type TimelineEvent = {
  ts: number;
  type: "buy" | "sell" | "transfer" | "funding" | "narrative" | "alert";
  detail: string;
  severity?: "info" | "warning" | "danger";
  metadata?: Record<string, any>;
};

/**
 * Builds a timeline of events for an entity by combining:
 * - On-chain flows
 * - AI narrative triggers
 * - Funding regime changes
 * - Market context events
 */
export async function getEntityTimeline(
  id: string,
  flows: EntityFlow[]
): Promise<TimelineEvent[]> {
  const events: TimelineEvent[] = [];

  // Convert flows to timeline events
  flows.forEach((flow) => {
    events.push({
      ts: flow.timestamp,
      type: flow.direction === "in" ? "buy" : "sell",
      detail: `${flow.direction === "in" ? "Accumulated" : "Distributed"} $${formatUsd(
        flow.sizeUsd
      )} ${flow.asset}${flow.priceAtTime ? ` at $${flow.priceAtTime.toFixed(2)}` : ""}`,
      severity: "info",
      metadata: {
        sizeUsd: flow.sizeUsd,
        asset: flow.asset,
        txHash: flow.txHash,
      },
    });
  });

  // Add AI narrative events (mock for now - will integrate with narrative engine)
  const now = Date.now();

  events.push({
    ts: now - 3600_000 * 1,
    type: "narrative",
    detail: "AI flagged whale accumulation pattern consistent with prior rallies.",
    severity: "info",
  });

  events.push({
    ts: now - 3600_000 * 8,
    type: "funding",
    detail: "Funding rate flipped negative (-2.3% APR) - shorters paying longs.",
    severity: "warning",
  });

  events.push({
    ts: now - 3600_000 * 18,
    type: "alert",
    detail: "Entity entered top 10 accumulators for 24h period.",
    severity: "info",
  });

  events.push({
    ts: now - 3600_000 * 30,
    type: "narrative",
    detail: "Behavior fingerprint matches 'buy-the-dip' pattern from Oct 2024.",
    severity: "info",
  });

  // Sort by timestamp descending (newest first)
  return events.sort((a, b) => b.ts - a.ts);
}

function formatUsd(value: number): string {
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M";
  if (value >= 1_000) return (value / 1_000).toFixed(1) + "K";
  return value.toFixed(0);
}
