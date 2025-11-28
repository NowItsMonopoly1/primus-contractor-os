// src/components/markets/MarketCharts.tsx
"use client";

import BaseChartWrapper from "@/src/components/charts/BaseChart";
import LineChart from "@/src/components/charts/LineChart";
import AreaChart from "@/src/components/charts/AreaChart";
import BarChart from "@/src/components/charts/BarChart";
import HeatmapMatrix from "@/src/components/charts/HeatmapMatrix";
import type { HeatmapPoint } from "@/src/lib/charts/heatmap";

type Props = {
  symbol: string;
  showLiquidations?: boolean;
};

// Generate mock time-series data
function generatePriceData(basePrice: number) {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: basePrice + Math.sin(i / 4) * (basePrice * 0.05) + (Math.random() - 0.5) * (basePrice * 0.02),
  }));
}

function generateVolumeData() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 1000000 + Math.random() * 500000 + Math.sin(i / 3) * 300000,
  }));
}

function generateFundingData() {
  return Array.from({ length: 8 }, (_, i) => ({
    label: `${i * 3}h`,
    value: (Math.random() - 0.5) * 0.15,
  }));
}

function generateLiquidationHeatmap(): HeatmapPoint[] {
  const priceBands = ["<135", "135-140", "140-145", "145-150", ">150"];
  const times = ["0-6h", "6-12h", "12-18h", "18-24h"];

  const data: HeatmapPoint[] = [];
  for (const time of times) {
    for (const band of priceBands) {
      data.push({
        xLabel: band,
        yLabel: time,
        value: Math.random() * 10000000 + 1000000,
      });
    }
  }
  return data;
}

export default function MarketCharts({ symbol, showLiquidations = false }: Props) {
  // In production, fetch real data based on symbol
  const basePrice = symbol === "SOL" ? 142 : symbol === "BTC" ? 43800 : 2287;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <BaseChartWrapper title="24h Price Action">
        <LineChart data={generatePriceData(basePrice)} />
      </BaseChartWrapper>

      <BaseChartWrapper title="24h Volume Profile">
        <AreaChart data={generateVolumeData()} />
      </BaseChartWrapper>

      <BaseChartWrapper title="Funding Rate History">
        <BarChart data={generateFundingData()} />
      </BaseChartWrapper>

      {showLiquidations && (
        <BaseChartWrapper title="Liquidation Heatmap">
          <HeatmapMatrix data={generateLiquidationHeatmap()} />
        </BaseChartWrapper>
      )}
    </div>
  );
}
