// src/app/api/reports/weekly/route.ts

import { NextResponse } from "next/server";
import {
  getLiveIndicatorSnapshot,
  getLiveNarratives,
} from "@/src/lib/ai/narratives";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [snapshot, narratives] = await Promise.all([
      getLiveIndicatorSnapshot(),
      getLiveNarratives(),
    ]);

    const header = [
      "asset",
      "price",
      "price_change_24h_pct",
      "whale_netflow_24h_usd",
      "funding_apr",
      "liq_cluster_usd",
      "ai_confidence",
      "narrative_id",
      "narrative_title",
      "narrative_severity",
      "narrative_tags",
      "narrative_body",
    ];

    const rows: string[] = [];

    if (narratives.length === 0) {
      rows.push(
        [
          snapshot.asset,
          snapshot.price,
          snapshot.priceChange24h,
          snapshot.whaleNetflowUsd24h,
          snapshot.fundingApr,
          snapshot.liquidationsClusterUsd,
          snapshot.aiConfidence,
          "",
          "No major anomalies detected",
          "info",
          "",
          "The system did not detect any extreme conditions across flows, funding, or liquidations.",
        ]
          .map(toCsvCell)
          .join(",")
      );
    } else {
      for (const n of narratives) {
        rows.push(
          [
            snapshot.asset,
            snapshot.price,
            snapshot.priceChange24h,
            snapshot.whaleNetflowUsd24h,
            snapshot.fundingApr,
            snapshot.liquidationsClusterUsd,
            snapshot.aiConfidence,
            n.id,
            n.title,
            n.severity,
            n.tags.join("|"),
            n.body,
          ]
            .map(toCsvCell)
            .join(",")
        );
      }
    }

    const csv = [header.join(","), ...rows].join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="primus_weekly_smart_money_report.csv"',
      },
    });
  } catch (err) {
    console.error("[Primus Reports] Failed to generate weekly report:", err);
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }
}

function toCsvCell(v: unknown): string {
  const s = String(v ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}
