// lib/ai/narratives.ts

export type NarrativeSeverity = 'info' | 'warning' | 'danger';

export type NarrativeTag = 'whales' | 'funding' | 'liquidations' | 'macro' | 'ai-signal';

export interface IndicatorSnapshot {
  asset: string; // e.g. "SOL"
  price: number;
  priceChange24h: number; // in %
  whaleNetflowUsd24h: number; // e.g. +52000000
  fundingApr: number; // e.g. 15.37
  liquidationsClusterUsd: number; // e.g. 211000000
  aiConfidence: number; // 0–100
}

export interface Narrative {
  id: string;
  title: string;
  body: string;
  severity: NarrativeSeverity;
  tags: NarrativeTag[];
}

/**
 * Deterministic rules-based engine that turns a snapshot
 * into a small set of AI-style narratives.
 * You can later swap this for a true LLM call without
 * changing the component interfaces.
 */
export function buildNarrativesFromSnapshot(snapshot: IndicatorSnapshot): Narrative[] {
  const narratives: Narrative[] = [];

  // 1) Whale flows
  if (Math.abs(snapshot.whaleNetflowUsd24h) > 10_000_000) {
    const dir = snapshot.whaleNetflowUsd24h > 0 ? 'accumulating' : 'distributing';
    const sev: NarrativeSeverity = snapshot.whaleNetflowUsd24h > 0 ? 'info' : 'warning';

    narratives.push({
      id: 'whales',
      title: `Whales are ${dir} ${snapshot.asset}`,
      body:
        snapshot.whaleNetflowUsd24h > 0
          ? `Top wallets have net accumulated ~$${fmtUsd(
              snapshot.whaleNetflowUsd24h
            )} over the last 24h. Historically, similar accumulation has preceded upside moves when funding is not aggressively long.`
          : `Top wallets have net distributed ~$${fmtUsd(
              -snapshot.whaleNetflowUsd24h
            )} over the last 24h. Persistent distribution into strength can be an early sign of exhaustion.`,
      severity: sev,
      tags: ['whales'],
    });
  }

  // 2) Funding + AI confidence
  if (snapshot.fundingApr > 12 && snapshot.aiConfidence > 70) {
    narratives.push({
      id: 'funding-ai-long',
      title: 'Crowded long trade with strong AI momentum',
      body: `Funding APR sits around ${snapshot.fundingApr.toFixed(
        2
      )}% while Primus AI confidence is ${snapshot.aiConfidence.toFixed(
        0
      )}%. This is a classic "crowded long" regime: upside can continue, but the risk/reward favors tight risk controls and watching for funding reversals.`,
      severity: 'warning',
      tags: ['funding', 'ai-signal'],
    });
  } else if (snapshot.fundingApr < 0 && snapshot.aiConfidence > 65) {
    narratives.push({
      id: 'funding-ai-squeeze',
      title: 'Negative funding with bullish AI signal',
      body: `Funding is negative (${snapshot.fundingApr.toFixed(
        2
      )}% APR), meaning shorts are paying longs. Primus AI still reads a bullish setup (confidence ${snapshot.aiConfidence.toFixed(
        0
      )}%), a regime that often precedes short squeezes when liquidity is thin.`,
      severity: 'info',
      tags: ['funding', 'ai-signal'],
    });
  }

  // 3) Liquidation cluster
  if (snapshot.liquidationsClusterUsd > 100_000_000) {
    narratives.push({
      id: 'liquidations',
      title: 'High-impact liquidation cluster below spot',
      body: `There is roughly $${fmtUsd(
        snapshot.liquidationsClusterUsd
      )} in stacked liquidation liquidity around key levels. Sharp moves into this zone can trigger cascade events, amplifying volatility in both directions.`,
      severity: 'danger',
      tags: ['liquidations'],
    });
  }

  // 4) Macro price context
  if (Math.abs(snapshot.priceChange24h) > 5) {
    const dir = snapshot.priceChange24h > 0 ? 'rallied' : 'sold off';
    const sev: NarrativeSeverity = snapshot.priceChange24h > 0 ? 'info' : 'warning';

    narratives.push({
      id: 'macro',
      title: `${snapshot.asset} has ${dir} ${snapshot.priceChange24h.toFixed(1)}% in 24h`,
      body: `${snapshot.asset} is trading at $${snapshot.price.toFixed(
        2
      )}, ${snapshot.priceChange24h > 0 ? 'up' : 'down'} ${Math.abs(
        snapshot.priceChange24h
      ).toFixed(
        1
      )}% in the last 24h. Combine this with whale flows, funding, and liquidation clusters to judge whether you're late to the move or still early.`,
      severity: sev,
      tags: ['macro'],
    });
  }

  if (!narratives.length) {
    narratives.push({
      id: 'neutral',
      title: 'No major anomalies detected',
      body: `Current on-chain flows, funding, and liquidation levels do not show extreme conditions. This is typically a regime where execution quality and local order flow matter more than macro extremes.`,
      severity: 'info',
      tags: ['macro'],
    });
  }

  return narratives;
}

/**
 * Simple mock helper you can use inside components
 * today without wiring real indicator data yet.
 */
export function getMockNarratives(): Narrative[] {
  return buildNarrativesFromSnapshot({
    asset: 'SOL',
    price: 185.2,
    priceChange24h: 2.1,
    whaleNetflowUsd24h: 52_000_000,
    fundingApr: 15.37,
    liquidationsClusterUsd: 211_000_000,
    aiConfidence: 84,
  });
}

function fmtUsd(v: number): string {
  if (v >= 1_000_000_000) return (v / 1_000_000_000).toFixed(1) + 'B';
  if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M';
  if (v >= 1_000) return (v / 1_000).toFixed(1) + 'K';
  return v.toFixed(0);
}

// --- LIVE DATA INTEGRATION -----------------------------------------

const NOOP_SNAPSHOT: IndicatorSnapshot = {
  asset: "SOL",
  price: 0,
  priceChange24h: 0,
  whaleNetflowUsd24h: 0,
  fundingApr: 0,
  liquidationsClusterUsd: 0,
  aiConfidence: 0,
};

/**
 * Fetches live indicators from existing API routes and builds
 * a snapshot for the narrative engine.
 *
 * NOTE: Adjust the field mappings to match your actual API responses.
 */
export async function getLiveIndicatorSnapshot(): Promise<IndicatorSnapshot> {
  try {
    const [priceRes, fundingRes, whalesRes, liqRes] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/indicators/sol-price`, {
        cache: "no-store",
      }),
      fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/indicators/funding-rates`,
        { cache: "no-store" }
      ),
      fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/indicators/whale-tracker`,
        { cache: "no-store" }
      ),
      fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/indicators/index-performance`,
        { cache: "no-store" }
      ),
    ]);

    if (!priceRes.ok || !fundingRes.ok || !whalesRes.ok || !liqRes.ok) {
      console.warn("[Primus AI] One or more indicator endpoints returned non-200.");
      return NOOP_SNAPSHOT;
    }

    const [priceJson, fundingJson, whalesJson, liqJson] = await Promise.all([
      priceRes.json(),
      fundingRes.json(),
      whalesRes.json(),
      liqRes.json(),
    ]);

    // ⚠️ ASSUMED SHAPES – tweak these mappings to your real responses.
    const asset = priceJson.asset ?? "SOL";
    const price = Number(priceJson.price ?? priceJson.last ?? 0);
    const priceChange24h = Number(priceJson.change24h ?? priceJson.change ?? 0);

    const fundingApr = Number(
      fundingJson.apr ??
        fundingJson.currentApr ??
        fundingJson.current?.apr ??
        0
    );

    const whaleNetflowUsd24h = Number(
      whalesJson.netflowUsd24h ??
        whalesJson.netflow_usd_24h ??
        whalesJson.summary?.netflowUsd24h ??
        0
    );

    const liquidationsClusterUsd = Number(
      liqJson.liquidationsClusterUsd ??
        liqJson.totalLiqUsd ??
        liqJson.clusters?.[0]?.notionalUsd ??
        0
    );

    const aiConfidence = Number(
      priceJson.aiConfidence ??
        priceJson.ai_confidence ??
        fundingJson.aiConfidence ??
        0
    );

    return {
      asset,
      price,
      priceChange24h,
      whaleNetflowUsd24h,
      fundingApr,
      liquidationsClusterUsd,
      aiConfidence,
    };
  } catch (err) {
    console.error("[Primus AI] Failed to fetch live indicators:", err);
    return NOOP_SNAPSHOT;
  }
}

/**
 * Public helper used by UI + reports to get live narratives.
 */
export async function getLiveNarratives(): Promise<Narrative[]> {
  const snap = await getLiveIndicatorSnapshot();
  return buildNarrativesFromSnapshot(snap);
}
