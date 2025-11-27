// src/lib/entities/getEntityFlows.ts

export type EntityFlow = {
  timestamp: number;
  direction: "in" | "out";
  asset: string;
  sizeUsd: number;
  txHash: string;
  priceAtTime?: number;
};

/**
 * Fetches entity flows from the whale tracker API.
 * In production, this would query by specific wallet address.
 */
export async function getEntityFlows(
  wallet: string
): Promise<EntityFlow[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/indicators/whale-tracker?wallet=${wallet}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.warn(`[Entity Flows] API returned ${res.status} for wallet ${wallet}`);
      return getMockEntityFlows();
    }

    const json = await res.json();

    // Map API response to EntityFlow format
    return json.events?.map((e: any) => ({
      timestamp: e.timestamp ?? Date.now(),
      direction: e.type === "in" || e.action === "buy" ? "in" : "out",
      asset: e.asset ?? "SOL",
      sizeUsd: e.sizeUsd ?? e.usd ?? e.amount ?? 0,
      txHash: e.tx ?? e.hash ?? "",
      priceAtTime: e.price ?? undefined,
    })) ?? getMockEntityFlows();
  } catch (err) {
    console.error("[Entity Flows] Failed to fetch:", err);
    return getMockEntityFlows();
  }
}

/**
 * Mock flows for demo purposes - replace with real API once available
 */
function getMockEntityFlows(): EntityFlow[] {
  const now = Date.now();
  return [
    {
      timestamp: now - 3600_000 * 2,
      direction: "in",
      asset: "SOL",
      sizeUsd: 1_250_000,
      txHash: "5xKm...abc",
      priceAtTime: 182.5,
    },
    {
      timestamp: now - 3600_000 * 6,
      direction: "in",
      asset: "SOL",
      sizeUsd: 875_000,
      txHash: "9pLn...def",
      priceAtTime: 179.2,
    },
    {
      timestamp: now - 3600_000 * 12,
      direction: "out",
      asset: "SOL",
      sizeUsd: 450_000,
      txHash: "2qRm...ghi",
      priceAtTime: 188.7,
    },
    {
      timestamp: now - 3600_000 * 24,
      direction: "in",
      asset: "SOL",
      sizeUsd: 2_100_000,
      txHash: "7tSn...jkl",
      priceAtTime: 175.4,
    },
    {
      timestamp: now - 3600_000 * 36,
      direction: "in",
      asset: "SOL",
      sizeUsd: 1_650_000,
      txHash: "4uTp...mno",
      priceAtTime: 172.1,
    },
    {
      timestamp: now - 3600_000 * 48,
      direction: "out",
      asset: "SOL",
      sizeUsd: 3_200_000,
      txHash: "8vUq...pqr",
      priceAtTime: 195.3,
    },
  ];
}
