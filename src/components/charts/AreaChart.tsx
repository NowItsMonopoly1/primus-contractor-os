// src/components/charts/AreaChart.tsx
"use client";

import {
  ResponsiveContainer,
  AreaChart as RCAreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { primusGradients, primusChartColors } from "@/src/lib/charts/theme";

export default function AreaChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RCAreaChart data={data} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="primusArea" x1="0" y1="0" x2="0" y2="1">
            {primusGradients.areaDual.map((g) => (
              <stop key={g.offset} offset={g.offset} stopColor={g.color} />
            ))}
          </linearGradient>
        </defs>

        <CartesianGrid stroke={primusChartColors.grid} vertical={false} />

        <XAxis dataKey="time" stroke={primusChartColors.axis} fontSize={11} />
        <YAxis stroke={primusChartColors.axis} fontSize={11} />

        <Tooltip
          contentStyle={{
            backgroundColor: "#10121c",
            border: "1px solid rgba(255,47,125,0.3)",
            borderRadius: "10px",
            fontSize: "11px",
            color: primusChartColors.text,
          }}
        />

        <Area
          type="monotone"
          dataKey="value"
          stroke={primusChartColors.pink}
          fill="url(#primusArea)"
          strokeWidth={2}
          animationDuration={600}
        />
      </RCAreaChart>
    </ResponsiveContainer>
  );
}
