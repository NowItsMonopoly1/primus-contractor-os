// src/app/dashboards/smart-money/page.tsx
"use client";

import PageShell from "@/src/components/layout/PageShell";
import BaseChartWrapper from "@/src/components/charts/BaseChart";
import AreaChart from "@/src/components/charts/AreaChart";
import ScatterPlot from "@/src/components/charts/ScatterPlot";
import BarChart from "@/src/components/charts/BarChart";
import LineChart from "@/src/components/charts/LineChart";

// Mock data generators
function generateWhaleNetflows() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: (Math.random() - 0.4) * 3000000 + Math.sin(i / 3) * 1000000,
  }));
}

function generateEntityClusters() {
  return Array.from({ length: 15 }, () => ({
    x: (Math.random() - 0.5) * 10,
    y: (Math.random() - 0.5) * 10,
    z: Math.random() * 100 + 50,
  }));
}

function generateSmartMoneyScores() {
  const entities = ["a16z", "Jump", "Galaxy", "Saylor", "Cumberland", "Wintermute"];
  return entities.map((label) => ({
    label,
    value: Math.floor(Math.random() * 40) + 60,
  }));
}

function generateAccumulationTrend() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 50 + Math.sin(i / 4) * 20 + (Math.random() - 0.5) * 10,
  }));
}

export default function SmartMoneyDashboard() {
  return (
    <PageShell>
      {/* Dashboard Header */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-[--primus-text-main] uppercase tracking-wide mb-2">
          Smart Money Radar
        </h1>
        <p className="text-sm text-[--primus-text-muted] max-w-2xl">
          Track whale wallets, entity flows, and institutional behavior patterns in real-time.
        </p>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BaseChartWrapper title="Whale Net Flows (24h)">
          <AreaChart data={generateWhaleNetflows()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Entity Behavior Clusters">
          <ScatterPlot data={generateEntityClusters()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Smart Money Score Distribution">
          <BarChart data={generateSmartMoneyScores()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Accumulation Index">
          <LineChart data={generateAccumulationTrend()} />
        </BaseChartWrapper>
      </div>
    </PageShell>
  );
}
