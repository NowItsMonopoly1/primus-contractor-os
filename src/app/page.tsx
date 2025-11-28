// src/app/page.tsx
import PrimusPageShell from "@/src/components/layout/PrimusPageShell";
import PrimusHero from "@/src/components/home/PrimusHero";
import PrimusPanel from "@/src/components/ui/PrimusPanel";
import Link from "next/link";

export default function HomePage() {
  return (
    <PrimusPageShell>
      <PrimusHero />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <PrimusPanel
          title="Smart Money Radar"
          subtitle="Track labeled whales, funds and high-impact entities in real time."
          glow
        >
          <ul className="text-[12px] space-y-1 pq-muted">
            <li>• Net accumulation & distribution heatmaps</li>
            <li>• Entity behavior fingerprints</li>
            <li>• Jump / a16z / Wintermute tracking</li>
          </ul>
          <div className="mt-4">
            <Link href="/dashboards/smart-money" className="pq-btn pq-btn-outline">
              Open Smart Money Dashboard
            </Link>
          </div>
        </PrimusPanel>

        <PrimusPanel
          title="Derivatives Console"
          subtitle="Funding, open interest, liquidation walls and volatility regimes."
        >
          <ul className="text-[12px] space-y-1 pq-muted">
            <li>• OI-weighted funding rates</li>
            <li>• Liquidation cascade mapping</li>
            <li>• Regime shifts & squeezes</li>
          </ul>
          <div className="mt-4">
            <Link href="/dashboards/derivatives" className="pq-btn pq-btn-outline">
              Open Derivatives Dashboard
            </Link>
          </div>
        </PrimusPanel>

        <PrimusPanel
          title="Macro Solana Regimes"
          subtitle="One glance view of Solana's macro structure and AI outlook."
        >
          <ul className="text-[12px] space-y-1 pq-muted">
            <li>• Trend & volatility state</li>
            <li>• Whale + funding confluence</li>
            <li>• AI regime and risk score</li>
          </ul>
          <div className="mt-4">
            <Link href="/dashboards/macro" className="pq-btn pq-btn-outline">
              Open Macro Dashboard
            </Link>
          </div>
        </PrimusPanel>
      </div>
    </PrimusPageShell>
  );
}
