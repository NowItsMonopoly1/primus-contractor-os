// src/components/charts/BaseChart.tsx
import React from "react";

export default function BaseChartWrapper({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="primus-panel p-4 rounded-xl">
      {title && (
        <div className="text-[12px] mb-3 font-semibold text-[--primus-pink] tracking-wide uppercase">
          {title}
        </div>
      )}
      <div
        className="relative h-full w-full"
        style={{
          minHeight: "280px",
        }}
      >
        {children}
      </div>
    </div>
  );
}
