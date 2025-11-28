// src/components/dashboards/DashboardBuilder.tsx
"use client";

import { useEffect, useState } from "react";
import BaseChartWrapper from "@/src/components/charts/BaseChart";
import LineChart from "@/src/components/charts/LineChart";
import AreaChart from "@/src/components/charts/AreaChart";
import BarChart from "@/src/components/charts/BarChart";

type PanelType = "price" | "funding" | "whales" | "volume";

const PANEL_CHOICES: { id: PanelType; label: string }[] = [
  { id: "price", label: "SOL Price" },
  { id: "funding", label: "Funding Rates" },
  { id: "whales", label: "Whale Netflows" },
  { id: "volume", label: "Volume Profile" },
];

type LayoutState = PanelType[];

const STORAGE_KEY = "primus.dashboard.layout.v1";

// Mock data generators
function generatePriceData() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 140 + Math.sin(i / 4) * 10 + Math.random() * 5,
  }));
}

function generateFundingData() {
  return Array.from({ length: 12 }, (_, i) => ({
    label: `${i * 2}h`,
    value: Math.random() * 0.1 - 0.05,
  }));
}

function generateWhaleData() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.sin(i / 3) * 1000000 + Math.random() * 500000,
  }));
}

function generateVolumeData() {
  return Array.from({ length: 24 }, (_, i) => ({
    label: `${i}:00`,
    value: 1000000 + Math.random() * 500000,
  }));
}

export default function DashboardBuilder() {
  const [layout, setLayout] = useState<LayoutState>(["price", "funding", "whales"]);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as LayoutState;
        if (Array.isArray(parsed) && parsed.length) setLayout(parsed);
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
    }
  }, [layout]);

  function togglePanel(id: PanelType) {
    setLayout((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  return (
    <div className="space-y-4">
      <div className="primus-panel p-3 flex flex-wrap gap-2 items-center">
        <span className="text-[11px] text-[--primus-text-soft] uppercase tracking-[0.16em]">
          Panels
        </span>
        {PANEL_CHOICES.map((p) => {
          const active = layout.includes(p.id);
          return (
            <button
              key={p.id}
              onClick={() => togglePanel(p.id)}
              className={[
                "px-2 py-0.5 rounded-full text-[11px] border transition-colors",
                active
                  ? "border-[--primus-pink] bg-[rgba(255,47,125,0.18)] text-[--primus-pink]"
                  : "border-[rgba(255,255,255,0.08)] text-[--primus-text-muted] hover:text-[--primus-cyan] hover:border-[--primus-cyan]",
              ].join(" ")}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {layout.includes("price") && (
          <BaseChartWrapper title="SOL Price">
            <LineChart data={generatePriceData()} />
          </BaseChartWrapper>
        )}
        {layout.includes("funding") && (
          <BaseChartWrapper title="Funding Rates">
            <BarChart data={generateFundingData()} />
          </BaseChartWrapper>
        )}
        {layout.includes("whales") && (
          <BaseChartWrapper title="Whale Netflows">
            <AreaChart data={generateWhaleData()} />
          </BaseChartWrapper>
        )}
        {layout.includes("volume") && (
          <BaseChartWrapper title="Volume Profile">
            <BarChart data={generateVolumeData()} />
          </BaseChartWrapper>
        )}
      </div>
    </div>
  );
}
