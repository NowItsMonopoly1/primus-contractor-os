// src/components/home/PrimusHero.tsx
import Image from "next/image";
import Link from "next/link";

export default function PrimusHero() {
  return (
    <section className="relative mb-8 overflow-hidden rounded-[24px] border border-[rgba(255,47,125,0.4)] shadow-[0_28px_80px_rgba(0,0,0,0.92)]">
      {/* BACKGROUND: quantum brain image + overlays */}
      <div className="absolute inset-0">
        <Image
          src="/primusquant-hero.jpg"
          alt="PrimusQuant Neural Intelligence Core"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Darken + color grade so text is readable */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(5,6,11,0.15),rgba(5,6,11,0.9))]" />
        {/* Pink / cyan vignette to echo the brain glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,47,125,0.35),transparent_60%)] mix-blend-screen opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(51,214,255,0.2),transparent_55%)] mix-blend-screen opacity-60" />
      </div>

      {/* CONTENT */}
      <div className="relative px-6 md:px-10 py-9 md:py-11 flex flex-col md:flex-row gap-8 items-center">
        {/* Left: text column */}
        <div className="flex-1 space-y-4">
          <div className="pq-eyebrow text-[var(--pq-cyan)]">
            The Solana Quant Intelligence Terminal
          </div>

          <h1 className="pq-heading-xl">
            Step inside the{" "}
            <span className="text-[var(--pq-pink)]">PrimusQuant</span> neural
            engine.
          </h1>

          <p className="pq-muted max-w-xl">
            Institutional Solana intelligence for desks that live on smart
            money, derivatives regimes and liquidation cascades. One terminal
            for entities, markets, and AI signals.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/dashboards" className="pq-btn pq-btn-primary">
              View Quant Dashboards
            </Link>
            <Link href="/entities" className="pq-btn pq-btn-outline">
              Track Smart Money Entities
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 text-[11px] text-[var(--pq-text-soft)] pt-3">
            <span>Solana · Perpetuals · Smart Money</span>
            <span>Primus Systems LLC · 2025</span>
          </div>
        </div>

        {/* Right: mini "neural core" orb to echo the big hero */}
        <div className="hidden md:flex flex-1 justify-end">
          <div className="relative h-56 w-56">
            <div className="absolute inset-0 rounded-full border border-[rgba(255,47,125,0.7)] bg-[radial-gradient(circle_at_top,#ff2f7d,#05060b)] shadow-[0_0_45px_rgba(255,47,125,0.7)] opacity-90" />
            <div className="absolute inset-3 rounded-full border border-[rgba(51,214,255,0.6)] opacity-80" />
            <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(51,214,255,0.35),transparent_70%)] opacity-80" />
            <div className="absolute inset-x-6 bottom-10 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.8)] to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="pq-eyebrow text-[var(--pq-cyan)]">
                Neural Liquidity Core
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
