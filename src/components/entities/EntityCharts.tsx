// src/components/entities/EntityCharts.tsx
"use client";

import BaseChartWrapper from "@/src/components/charts/BaseChart";
import LineChart from "@/src/components/charts/LineChart";
import AreaChart from "@/src/components/charts/AreaChart";
import BarChart from "@/src/components/charts/BarChart";
import ScatterPlot from "@/src/components/charts/ScatterPlot";

type Props = {
  entityId: string;
};

// Generate mock data for entity analysis
function generateFlowData() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: (Math.random() - 0.4) * 2000000,
  }));
}

function generatePositionData() {
  const assets = ["SOL", "BTC", "ETH", "JUP", "RAY", "BONK"];
  return assets.map((label) => ({
    label,
    value: Math.random() * 10000000 + 1000000,
  }));
}

function generateActivityData() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.floor(Math.random() * 50) + 10,
  }));
}

function generateBehaviorCluster() {
  return Array.from({ length: 20 }, () => ({
    x: (Math.random() - 0.5) * 10,
    y: (Math.random() - 0.5) * 10,
    z: Math.random() * 100 + 50,
  }));
}

export default function EntityCharts({ entityId }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <BaseChartWrapper title="Net Flow (24h)">
        <AreaChart data={generateFlowData()} />
      </BaseChartWrapper>

      <BaseChartWrapper title="Position Distribution">
        <BarChart data={generatePositionData()} />
      </BaseChartWrapper>

      <BaseChartWrapper title="Trade Frequency">
        <LineChart data={generateActivityData()} />
      </BaseChartWrapper>

      <BaseChartWrapper title="Behavior Cluster Analysis">
        <ScatterPlot data={generateBehaviorCluster()} />
      </BaseChartWrapper>
    </div>
  );
}
