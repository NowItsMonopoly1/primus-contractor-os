// src/app/dashboards/macro/page.tsx
"use client";

import PageShell from "@/src/components/layout/PageShell";
import BaseChartWrapper from "@/src/components/charts/BaseChart";
import LineChart from "@/src/components/charts/LineChart";
import AreaChart from "@/src/components/charts/AreaChart";
import BarChart from "@/src/components/charts/BarChart";

// Mock data generators
function generatePriceStructure() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 142 + Math.sin(i / 4) * 10 + (Math.random() - 0.5) * 5,
  }));
}

function generateVolumeProfile() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 2000000 + Math.sin(i / 3) * 800000 + Math.random() * 400000,
  }));
}

function generateRegimeIndicator() {
  const regimes = ["Bull", "Bear", "Choppy", "Trending", "Volatile", "Calm"];
  return regimes.map((label) => ({
    label,
    value: Math.floor(Math.random() * 100),
  }));
}

function generateMarketSentiment() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 50 + Math.sin(i / 5) * 25 + (Math.random() - 0.5) * 15,
  }));
}

export default function MacroDashboard() {
  return (
    <PageShell>
      {/* Dashboard Header */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-[--primus-text-main] uppercase tracking-wide mb-2">
          Solana Macro Regime
        </h1>
        <p className="text-sm text-[--primus-text-muted] max-w-2xl">
          Market structure analysis, volume patterns, and AI-powered regime detection for SOL.
        </p>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BaseChartWrapper title="SOL Price Structure">
          <LineChart data={generatePriceStructure()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Volume Profile">
          <AreaChart data={generateVolumeProfile()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="AI Regime Classification">
          <BarChart data={generateRegimeIndicator()} />
        </BaseChartWrapper>

        <BaseChartWrapper title="Market Sentiment Index">
          <LineChart data={generateMarketSentiment()} />
        </BaseChartWrapper>
      </div>
    </PageShell>
  );
}
