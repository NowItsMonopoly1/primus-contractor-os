// src/app/api/markets/compare/route.ts
import { NextResponse } from "next/server";
import { getMarketSnapshot } from "@/src/lib/markets/getMarket";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const assetsParam = searchParams.get("assets") ?? "SOL,BTC";
  const assets = assetsParam.split(",").filter(Boolean);

  // Generate normalized price index (100 = 24h open)
  const now = Date.now();
  const hours = 24;
  const points = [];

  for (let i = 0; i < hours; i++) {
    const time = new Date(now - (hours - i) * 3600 * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const point: any = { time };

    assets.forEach((asset) => {
      const market = getMarketSnapshot(asset);
      if (market) {
        // Simulate price movement (in production, use real time-series data)
        const baseValue = 100;
        const volatility = Math.sin((i / hours) * Math.PI * 2) * 5;
        const trend = (market.change24h / 24) * i;
        point[asset] = baseValue + trend + volatility + (Math.random() - 0.5) * 2;
      }
    });

    points.push(point);
  }

  return NextResponse.json({ data: points });
}
