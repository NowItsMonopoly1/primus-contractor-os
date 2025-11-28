// src/components/charts/LineChart.tsx
"use client";

import {
  ResponsiveContainer,
  LineChart as RCLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { primusChartColors, primusGradients } from "@/src/lib/charts/theme";

export default function LineChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RCLineChart data={data} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
        {/* Grid */}
        <CartesianGrid stroke={primusChartColors.grid} vertical={false} />

        {/* Axes */}
        <XAxis
          dataKey="time"
          stroke={primusChartColors.axis}
          fontSize={11}
          tickMargin={8}
        />
        <YAxis
          stroke={primusChartColors.axis}
          fontSize={11}
          tickMargin={8}
          domain={["dataMin", "dataMax"]}
        />

        {/* Tooltip */}
        <Tooltip
          contentStyle={{
            backgroundColor: "#10121c",
            border: "1px solid rgba(255,47,125,0.3)",
            borderRadius: "10px",
            fontSize: "11px",
            color: primusChartColors.text,
          }}
          labelStyle={{ color: primusChartColors.cyan }}
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="primusPinkLine" x1="0" y1="0" x2="0" y2="1">
            {primusGradients.linePink.map((g) => (
              <stop key={g.offset} offset={g.offset} stopColor={g.color} />
            ))}
          </linearGradient>
        </defs>

        <Line
          type="monotone"
          dataKey="value"
          stroke="url(#primusPinkLine)"
          strokeWidth={2}
          dot={false}
          animationDuration={700}
        />
      </RCLineChart>
    </ResponsiveContainer>
  );
}
