// src/app/compare/page.tsx
import { Suspense } from "react";
import PageShell from "@/src/components/layout/PageShell";
import CompareSelector from "@/src/components/compare/CompareSelector";
import CompareChartPanel from "@/src/components/compare/CompareChartPanel";

export const metadata = {
  title: "Market Comparison | PrimusQuant",
};

function CompareContent() {
  return (
    <section className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[--primus-text-main] uppercase tracking-wide">
            Market Comparison
          </h1>
          <p className="text-sm text-[--primus-text-muted] max-w-xl">
            Compare price, volatility, funding and liquidations across assets.
          </p>
        </div>
        <CompareSelector />
      </header>

      <CompareChartPanel />
    </section>
  );
}

export default function ComparePage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="text-[--primus-text-muted]">Loading comparison...</div>}>
        <CompareContent />
      </Suspense>
    </PageShell>
  );
}
