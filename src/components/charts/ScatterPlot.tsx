// src/components/charts/ScatterPlot.tsx
"use client";

import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ZAxis,
  CartesianGrid,
} from "recharts";

import { primusChartColors } from "@/src/lib/charts/theme";

export default function ScatterPlot({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid stroke={primusChartColors.grid} />

        <XAxis
          dataKey="x"
          name="Behavior Axis"
          stroke={primusChartColors.axis}
          fontSize={11}
        />
        <YAxis
          dataKey="y"
          name="Regime Sensitivity"
          stroke={primusChartColors.axis}
          fontSize={11}
        />

        <ZAxis dataKey="z" range={[60, 200]} />

        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          contentStyle={{
            backgroundColor: "#10121c",
            border: "1px solid rgba(255,47,125,0.3)",
            borderRadius: "10px",
            fontSize: "11px",
            color: primusChartColors.text,
          }}
        />

        <Scatter
          name="Clusters"
          data={data}
          fill={primusChartColors.cyan}
          stroke={primusChartColors.cyanSoft}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
