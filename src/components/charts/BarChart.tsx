// src/components/charts/BarChart.tsx
"use client";

import {
  ResponsiveContainer,
  BarChart as RCBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { primusChartColors } from "@/src/lib/charts/theme";

export default function BarChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RCBarChart data={data} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid stroke={primusChartColors.grid} vertical={false} />

        <XAxis dataKey="label" stroke={primusChartColors.axis} fontSize={11} />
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

        <Bar
          dataKey="value"
          fill={primusChartColors.pink}
          radius={[4, 4, 0, 0]}
        />
      </RCBarChart>
    </ResponsiveContainer>
  );
}
