// src/components/compare/CompareChartPanel.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useCallback } from "react";
import { useAutoRefresh } from "@/src/lib/hooks/useAutoRefresh";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { primusChartColors } from "@/src/lib/charts/theme";

type Point = { time: string; [symbol: string]: number | string };

export default function CompareChartPanel() {
  const params = useSearchParams();
  const assets = useMemo(
    () =>
      (params.get("assets")?.split(",") ?? ["SOL", "BTC"]).filter(Boolean),
    [params]
  );

  const fetchComparison = useCallback(async (): Promise<Point[]> => {
    const qs = new URLSearchParams();
    qs.set("assets", assets.join(","));
    const res = await fetch(`/api/markets/compare?${qs.toString()}`, {
      cache: "no-store",
    });
    const json = await res.json();
    return json.data ?? [];
  }, [assets]);

  const { data } = useAutoRefresh<Point[]>({
    fetcher: fetchComparison,
    intervalMs: 10000,
    initial: [],
  });

  const colors = [
    primusChartColors.pink,
    primusChartColors.cyan,
    "#F1C40F",
    "#9b59b6",
    "#2ecc71",
    "#e74c3c",
  ];

  return (
    <div className="primus-panel p-4 h-[360px]">
      <div className="text-[12px] mb-3 font-semibold text-[--primus-pink] tracking-wide uppercase">
        Normalized Price Index (100 = 24h Open)
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data ?? []} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid stroke={primusChartColors.grid} vertical={false} />
          <XAxis
            dataKey="time"
            stroke={primusChartColors.axis}
            fontSize={11}
            tickMargin={6}
          />
          <YAxis
            stroke={primusChartColors.axis}
            fontSize={11}
            tickMargin={6}
            domain={["dataMin", "dataMax"]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#10121c",
              border: "1px solid rgba(255,47,125,0.3)",
              borderRadius: 10,
              fontSize: 11,
              color: primusChartColors.text,
            }}
          />
          <Legend
            wrapperStyle={{
              fontSize: "11px",
              color: primusChartColors.text,
            }}
          />
          {assets.map((sym, i) => (
            <Line
              key={sym}
              type="monotone"
              dataKey={sym}
              name={sym}
              stroke={colors[i % colors.length]}
              dot={false}
              strokeWidth={2}
              animationDuration={650}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
