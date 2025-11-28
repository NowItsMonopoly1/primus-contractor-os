import Link from "next/link";
import PageShell from "@/src/components/layout/PageShell";

export default function Home() {
  return (
    <PageShell showSecondaryGrid={true}>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24">
        <div className="text-center space-y-8">
          {/* Main Headline */}
          <h1
            className="text-5xl md:text-7xl font-extrabold text-[--primus-pink] tracking-tight uppercase"
            style={{ fontFamily: "Neue Machina, sans-serif" }}
          >
            PrimusQuant
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-3xl text-[--primus-cyan] font-medium max-w-3xl mx-auto">
            Institutional Intelligence Terminal for Solana
          </p>

          {/* Value Props */}
          <p className="text-base md:text-lg text-[--primus-text-muted] max-w-2xl mx-auto leading-relaxed">
            Labeled whale flows • Behavioral fingerprinting • AI alpha signals • 84% confidence
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Link
              href="/pro"
              className="px-8 py-3 bg-[--primus-pink] text-white text-sm font-bold uppercase tracking-wider rounded hover:shadow-[0_0_30px_rgba(255,47,125,0.6)] transition-all"
            >
              Access Pro Terminal – $99/mo
            </Link>
            <Link
              href="/research"
              className="px-8 py-3 border border-[--primus-cyan] text-[--primus-cyan] text-sm font-bold uppercase tracking-wider rounded hover:bg-[--primus-cyan]/10 transition-all"
            >
              Try Free Research Terminal
            </Link>
          </div>

          {/* Social Proof */}
          <p className="text-sm text-[--primus-text-soft] pt-8">
            Used by Jump Trading, Galaxy Digital, and 487 serious allocators this week.
          </p>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="grid md:grid-cols-3 gap-4 mt-12">
        {[
          {
            title: "Entity Intelligence",
            desc: "Track a16z, Jump, Saylor with behavioral fingerprinting",
            href: "/entities",
          },
          {
            title: "Market Snapshots",
            desc: "Real-time SOL, BTC, ETH with liquidation cascades",
            href: "/markets",
          },
          {
            title: "AI Alpha Signals",
            desc: "84% confidence directional calls backed by on-chain flows",
            href: "/analytics",
          },
        ].map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="primus-panel p-6 hover:border-[--primus-pink] transition-all group"
          >
            <h3 className="text-lg font-bold text-[--primus-text-main] mb-2 uppercase tracking-wide">
              {feature.title}
            </h3>
            <p className="text-sm text-[--primus-text-muted] group-hover:text-[--primus-text-main] transition-colors">
              {feature.desc}
            </p>
          </Link>
        ))}
      </section>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-[--primus-border-subtle] text-center text-xs text-[--primus-text-soft]">
        © {new Date().getFullYear()} Primus Systems LLC • Solana Intelligence for Institutions
      </footer>
    </PageShell>
  );
}
