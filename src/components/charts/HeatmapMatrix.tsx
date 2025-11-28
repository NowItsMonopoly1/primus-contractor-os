// src/components/charts/HeatmapMatrix.tsx
"use client";

import {
  ResponsiveContainer,
  ScatterChart,
  ZAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Scatter,
} from "recharts";
import { HeatmapPoint, normalizeHeat, heatColor } from "@/src/lib/charts/heatmap";
import { primusChartColors } from "@/src/lib/charts/theme";

type Props = { data: HeatmapPoint[] };

export default function HeatmapMatrix({ data }: Props) {
  const { min, max } = normalizeHeat(data);

  // Map labels → indices so we can plot on numeric axes
  const xLabels = Array.from(new Set(data.map((d) => d.xLabel)));
  const yLabels = Array.from(new Set(data.map((d) => d.yLabel)));

  const points = data.map((d) => ({
    xIdx: xLabels.indexOf(d.xLabel),
    yIdx: yLabels.indexOf(d.yLabel),
    ...d,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
        <CartesianGrid stroke={primusChartColors.grid} />

        <XAxis
          type="number"
          dataKey="xIdx"
          tickFormatter={(v) => xLabels[v] ?? ""}
          tick={{ fontSize: 11, fill: primusChartColors.axis }}
          stroke={primusChartColors.axis}
          tickLine={false}
          axisLine={{ stroke: primusChartColors.axis }}
          interval={0}
        />
        <YAxis
          type="number"
          dataKey="yIdx"
          tickFormatter={(v) => yLabels[v] ?? ""}
          tick={{ fontSize: 11, fill: primusChartColors.axis }}
          stroke={primusChartColors.axis}
          tickLine={false}
          axisLine={{ stroke: primusChartColors.axis }}
          interval={0}
        />

        <ZAxis type="number" dataKey="value" range={[80, 180]} />

        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          contentStyle={{
            backgroundColor: "#10121c",
            border: "1px solid rgba(255,47,125,0.4)",
            borderRadius: 10,
            fontSize: 11,
            color: primusChartColors.text,
          }}
          formatter={(value: any, _name: any, entry: any) => {
            const p = entry.payload as any;
            return [
              `${p.value.toLocaleString()} USD`,
              `${p.yLabel} · ${p.xLabel}`,
            ];
          }}
        />

        <Scatter
          data={points}
          shape={(props: any) => {
            const { cx, cy, payload } = props;
            const color = heatColor(payload.value, min, max);
            const size = 24; // fixed cell size
            return (
              <rect
                x={cx - size / 2}
                y={cy - size / 2}
                width={size}
                height={size}
                rx={4}
                ry={4}
                fill={color}
                stroke="rgba(0,0,0,0.25)"
              />
            );
          }}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
