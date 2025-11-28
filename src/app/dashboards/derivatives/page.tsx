// src/app/dashboards/derivatives/page.tsx
"use client";

import PageShell from "@/src/components/layout/PageShell";
import BaseChartWrapper from "@/src/components/charts/BaseChart";
import BarChart from "@/src/components/charts/BarChart";
import LineChart from "@/src/components/charts/LineChart";
import HeatmapMatrix from "@/src/components/charts/HeatmapMatrix";
import AreaChart from "@/src/components/charts/AreaChart";
import type { HeatmapPoint } from "@/src/lib/charts/heatmap";

// Mock data generators
function generateFundingRates() {
  return Array.from({ length: 12 }, (_, i) => ({
    label: `${i * 2}h`,
    value: (Math.random() - 0.5) * 0.2,
  }));
}

function generateOpenInterest() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 500000000 + Math.sin(i / 3) * 100000000 + Math.random() * 50000000,
  }));
}

function generateLiquidationHeatmap(): HeatmapPoint[] {
  const priceBands = ["<135", "135-140", "140-145", "145-150", ">150"];
  const timeRanges = ["0-6h", "6-12h", "12-18h", "18-24h"];
  const data: HeatmapPoint[] = [];

  for (const time of timeRanges) {
    for (const band of priceBands) {
      data.push({
        xLabel: band,
        yLabel: time,
        value: Math.random() * 15000000 + 2000000,
      });
    }
  }
  return data;
}

function generateVolatilityIndex() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 40 + Math.sin(i / 4) * 15 + (Math.random() - 0.5) * 8,
  }));
}

export default function DerivativesDashboard() {
  return (
    <PageShell>
      {/* Dashboard Header */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-[--primus-text-main] uppercase tracking-wide mb-2">
          Derivatives Risk Console
        </h1>
        <p className="text-sm text-[--primus-text-muted] max-w-2xl">
          Monitor funding rates, open interest, liquidations, and volatility across Solana perps.
        </p>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BaseChartWrapper title="Funding Rate History">
          <BarChart data={generateFundingRates()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Open Interest Trend">
          <AreaChart data={generateOpenInterest()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Liquidation Heatmap">
          <HeatmapMatrix data={generateLiquidationHeatmap()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Implied Volatility Index">
          <LineChart data={generateVolatilityIndex()} />
        </BaseChartWrapper>
      </div>
    </PageShell>
  );
}
