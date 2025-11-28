// src/app/dashboards/page.tsx
import PrimusPageShell from "@/src/components/layout/PrimusPageShell";
import PrimusPanel from "@/src/components/ui/PrimusPanel";
import Link from "next/link";
import DashboardBuilder from "@/src/components/dashboards/DashboardBuilder";

export const metadata = {
  title: "Quant Dashboards | PrimusQuant",
};

export default function DashboardsPage() {
  return (
    <PrimusPageShell>
      <section className="mb-6 space-y-2">
        <div className="pq-eyebrow text-[var(--pq-cyan)]">Dashboards</div>
        <h1 className="pq-heading-lg">Quant Workspaces for Solana</h1>
        <p className="pq-muted max-w-2xl">
          Start from an institutional-grade preset or design your own workspace.
          All dashboards run on live data, smart money feeds and derivatives
          intelligence.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
        <PrimusPanel title="Smart Money Radar">
          <p className="pq-muted text-[12px] mb-3">
            Whale flows, entity scorecards and behavior fingerprints in a single
            cockpit.
          </p>
          <Link
            href="/dashboards/smart-money"
            className="pq-btn pq-btn-outline text-[11px]"
          >
            Use Smart Money Preset
          </Link>
        </PrimusPanel>

        <PrimusPanel title="Derivatives Risk Console">
          <p className="pq-muted text-[12px] mb-3">
            Funding regimes, OI shifts and liquidation bands for SOL and perps.
          </p>
          <Link
            href="/dashboards/derivatives"
            className="pq-btn pq-btn-outline text-[11px]"
          >
            Use Derivatives Preset
          </Link>
        </PrimusPanel>

        <PrimusPanel title="Macro Solana View">
          <p className="pq-muted text-[12px] mb-3">
            High-level regime view combining price structure, volume and smart
            money signals.
          </p>
          <Link
            href="/dashboards/macro"
            className="pq-btn pq-btn-outline text-[11px]"
          >
            Use Macro Preset
          </Link>
        </PrimusPanel>
      </div>

      {/* Custom builder section */}
      <PrimusPanel
        title="Custom Workspace"
        subtitle="Toggle charts, heatmaps and entity panels to build your own PrimusQuant layout."
        glow
      >
        <DashboardBuilder />
      </PrimusPanel>
    </PrimusPageShell>
  );
}
