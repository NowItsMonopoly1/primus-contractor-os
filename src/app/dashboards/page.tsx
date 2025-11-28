// src/app/dashboards/page.tsx
import Link from "next/link";
import PageShell from "@/src/components/layout/PageShell";
import DashboardBuilder from "@/src/components/dashboards/DashboardBuilder";

export const metadata = {
  title: "Quant Dashboards | PrimusQuant",
};

const PRESET_DASHBOARDS = [
  {
    title: "Smart Money Radar",
    description: "Track whale wallets, entity flows, and institutional behavior patterns in real-time.",
    href: "/dashboards/smart-money",
    icon: "🐋",
  },
  {
    title: "Derivatives Risk Console",
    description: "Monitor funding rates, open interest, liquidations, and perp market volatility.",
    href: "/dashboards/derivatives",
    icon: "📊",
  },
  {
    title: "Solana Macro Regime",
    description: "Market structure analysis, volume patterns, and AI-powered regime detection for SOL.",
    href: "/dashboards/macro",
    icon: "🌐",
  },
];

export default function DashboardsPage() {
  return (
    <PageShell>
      <section className="space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-[--primus-text-main] uppercase tracking-wide">
            Quant Dashboards
          </h1>
          <p className="text-sm text-[--primus-text-muted] max-w-2xl">
            Choose from prebuilt intelligence workspaces or build your own custom dashboard.
          </p>
        </header>

        {/* Preset Dashboards */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.16em] text-[--primus-text-soft] mb-4">
            Preset Workspaces
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {PRESET_DASHBOARDS.map((preset) => (
              <Link
                key={preset.href}
                href={preset.href}
                className="primus-panel p-6 hover:border-[--primus-pink] transition-all group space-y-3"
              >
                <div className="text-3xl">{preset.icon}</div>
                <h3 className="text-base font-bold text-[--primus-text-main] uppercase tracking-wide group-hover:text-[--primus-pink] transition-colors">
                  {preset.title}
                </h3>
                <p className="text-sm text-[--primus-text-muted] leading-relaxed">
                  {preset.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Custom Dashboard Builder */}
        <div className="pt-8 border-t border-[--primus-border-subtle]">
          <h2 className="text-xs uppercase tracking-[0.16em] text-[--primus-text-soft] mb-4">
            Custom Workspace
          </h2>
          <p className="text-sm text-[--primus-text-muted] mb-6 max-w-2xl">
            Configure your own dashboard with the panels you need. Your layout is saved automatically.
          </p>
          <DashboardBuilder />
        </div>
      </section>
    </PageShell>
  );
}
