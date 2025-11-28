import Link from "next/link";
import PageShell from "@/src/components/layout/PageShell";

export default function Home() {
  return (
    <PageShell showSecondaryGrid={false}>
      {/* Hero Section - Clean and Focused */}
      <section className="relative py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <h1
            className="text-6xl md:text-8xl font-extrabold text-[--primus-pink] tracking-tight uppercase leading-tight"
            style={{ fontFamily: "Neue Machina, sans-serif" }}
          >
            The Solana Quant Intelligence Terminal
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[--primus-text-main] max-w-2xl mx-auto leading-relaxed">
            Institutional-grade dashboards for smart money tracking, derivatives risk, and macro regime analysis.
          </p>

          {/* Single CTA */}
          <div className="pt-8">
            <Link
              href="/dashboards"
              className="inline-block px-10 py-4 bg-[--primus-pink] text-white text-sm font-bold uppercase tracking-wider rounded hover:shadow-[0_0_40px_rgba(255,47,125,0.7)] transition-all"
            >
              View Dashboards
            </Link>
          </div>

          {/* Social Proof */}
          <p className="text-xs text-[--primus-text-soft] pt-4">
            Trusted by Jump Trading, Galaxy Digital, and 487 institutional allocators.
          </p>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 py-12">
        {[
          {
            title: "Smart Money Radar",
            desc: "Track whale wallets and entity behavior patterns",
            href: "/dashboards/smart-money",
          },
          {
            title: "Derivatives Console",
            desc: "Monitor funding rates, OI, and liquidation cascades",
            href: "/dashboards/derivatives",
          },
          {
            title: "Macro Regime",
            desc: "Solana market structure and AI regime detection",
            href: "/dashboards/macro",
          },
        ].map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="primus-panel p-6 hover:border-[--primus-pink] transition-all group text-left"
          >
            <h3 className="text-base font-bold text-[--primus-text-main] mb-2 uppercase tracking-wide group-hover:text-[--primus-pink] transition-colors">
              {card.title}
            </h3>
            <p className="text-sm text-[--primus-text-muted] leading-relaxed">
              {card.desc}
            </p>
          </Link>
        ))}
      </section>

      {/* Minimal Footer */}
      <footer className="mt-20 pt-8 border-t border-[--primus-border-subtle] text-center">
        <div className="flex justify-center gap-6 text-xs text-[--primus-text-soft] mb-4">
          <Link href="/pricing" className="hover:text-[--primus-text-main] transition-colors">
            Pricing
          </Link>
          <Link href="/reports" className="hover:text-[--primus-text-main] transition-colors">
            Reports
          </Link>
          <Link href="/settings/api-keys" className="hover:text-[--primus-text-main] transition-colors">
            API
          </Link>
          <Link href="/status" className="hover:text-[--primus-text-main] transition-colors">
            Status
          </Link>
        </div>
        <p className="text-xs text-[--primus-text-soft]">
          © {new Date().getFullYear()} Primus Systems LLC
        </p>
      </footer>
    </PageShell>
  );
}
