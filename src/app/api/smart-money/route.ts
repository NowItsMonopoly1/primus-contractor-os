// src/app/api/smart-money/route.ts
import { NextResponse } from "next/server";
import { validateApiKey } from "@/src/lib/apiKeys";

export const dynamic = "force-dynamic";

/**
 * Protected API endpoint example.
 * Requires x-api-key header for access.
 *
 * Usage:
 * curl -H "x-api-key: primus_abc123..." https://primusinsights.com/api/smart-money
 */
export async function GET(req: Request) {
  const key = req.headers.get("x-api-key");
  if (!key) {
    return NextResponse.json(
      { error: "Missing API key. Include x-api-key header." },
      { status: 403 }
    );
  }

  const record = await validateApiKey(key);
  if (!record) {
    return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
  }

  // TODO: optional per-user rate limiting using record.userId

  // Example smart money data response
  const smartMoneyData = {
    timestamp: Date.now(),
    topFlows: [
      {
        entity: "a16z",
        direction: "accumulating",
        volumeUsd24h: 52_000_000,
        confidence: 94,
      },
      {
        entity: "jump",
        direction: "distributing",
        volumeUsd24h: 28_000_000,
        confidence: 87,
      },
      {
        entity: "galaxy",
        direction: "accumulating",
        volumeUsd24h: 15_000_000,
        confidence: 78,
      },
    ],
    netFlow24h: 39_000_000,
    dominantSignal: "accumulation",
  };

  return NextResponse.json({
    success: true,
    data: smartMoneyData,
    userId: record.userId,
  });
}
