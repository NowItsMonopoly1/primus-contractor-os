// src/lib/charts/heatmap.ts
export type HeatmapPoint = {
  xLabel: string;  // e.g. price band, funding regime, wallet cluster
  yLabel: string;  // e.g. time bucket, side (long/short)
  value: number;   // magnitude (liq size, flow, etc.)
};

export function normalizeHeat(values: HeatmapPoint[]): { min: number; max: number } {
  if (!values.length) return { min: 0, max: 1 };
  const nums = values.map((v) => v.value);
  return { min: Math.min(...nums), max: Math.max(...nums) || 1 };
}

export function heatColor(value: number, min: number, max: number): string {
  if (max === min) return "rgba(255,47,125,0.35)";
  const t = (value - min) / (max - min); // 0–1
  // blend cyan → pink → red
  const r = Math.round(51 + t * (255 - 51));
  const g = Math.round(214 - t * (214 - 47));
  const b = Math.round(255 - t * (255 - 85));
  const alpha = 0.18 + t * 0.65;
  return `rgba(${r},${g},${b},${alpha})`;
}
