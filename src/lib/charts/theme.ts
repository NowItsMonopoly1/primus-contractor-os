// src/lib/charts/theme.ts
export const primusChartColors = {
  bg: "#0b0d16",
  grid: "rgba(255,255,255,0.03)",
  axis: "rgba(255,255,255,0.25)",
  text: "#f7f7ff",
  pink: "#ff2f7d",
  pinkSoft: "rgba(255,47,125,0.7)",
  cyan: "#33d6ff",
  cyanSoft: "rgba(51,214,255,0.6)",
  danger: "#ff3355",
  success: "#2ecc71",
};

export const primusGradients = {
  linePink: [
    { offset: "0%", color: "rgba(255,47,125,1)" },
    { offset: "100%", color: "rgba(255,47,125,0.2)" },
  ],
  lineCyan: [
    { offset: "0%", color: "rgba(51,214,255,1)" },
    { offset: "100%", color: "rgba(51,214,255,0.2)" },
  ],
  areaDual: [
    { offset: "0%", color: "rgba(255,47,125,0.45)" },
    { offset: "60%", color: "rgba(51,214,255,0.28)" },
    { offset: "100%", color: "rgba(5,6,11,0)" },
  ],
};
