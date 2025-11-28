// src/components/home/PrimusHero.tsx
import Link from "next/link";

export default function PrimusHero() {
  return (
    <section className="relative mb-8 overflow-hidden rounded-[24px] border border-[rgba(255,47,125,0.35)] shadow-[0_28px_80px_rgba(0,0,0,0.9)]">
      {/* Background gradient - quantum brain aesthetic */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,47,125,0.35),rgba(5,6,11,0.88))]" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Content */}
      <div className="relative px-6 md:px-10 py-8 md:py-10 flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1 space-y-4">
          <div className="pq-eyebrow text-[var(--pq-cyan)]">
            The Solana Quant Intelligence Terminal
          </div>
          <h1 className="pq-heading-xl">
            See Solana through the{" "}
            <span className="text-[var(--pq-pink)]">PrimusQuant</span> neural
            engine.
          </h1>
          <p className="pq-muted max-w-xl">
            Track smart money flows, derivatives regimes, liquidation cascades,
            and AI signals in a single Solana-native terminal built for funds,
            desks, and advanced traders.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/dashboards" className="pq-btn pq-btn-primary">
              View Quant Dashboards
            </Link>
            <Link href="/entities" className="pq-btn pq-btn-outline">
              Explore Smart Money Entities
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 text-[11px] text-[var(--pq-text-soft)] pt-2">
            <span>Solana · Perps · Smart Money</span>
            <span>Whale intelligence · Liquidity regimes</span>
            <span>Primus Systems LLC · 2025</span>
          </div>
        </div>

        {/* Mini "brain" visual column */}
        <div className="hidden md:flex flex-1 justify-end">
          <div className="h-56 w-56 rounded-full border border-[rgba(255,47,125,0.7)] bg-[radial-gradient(circle_at_top,#ff2f7d,#05060b)] shadow-[0_0_45px_rgba(255,47,125,0.65)] relative overflow-hidden">
            <div className="absolute inset-4 rounded-full border border-[rgba(51,214,255,0.5)] opacity-70" />
            <div className="absolute inset-x-3 bottom-6 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.7)] to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="pq-eyebrow text-[var(--pq-cyan)]">
                Primus Neural Core
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
