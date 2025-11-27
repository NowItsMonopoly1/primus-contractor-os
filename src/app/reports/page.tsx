import ReportCard from '@/src/components/pro/ReportCard';
import AINarrativeFeed from '@/src/components/pro/AINarrativeFeed';
import Link from 'next/link';

export const metadata = {
  title: 'Reports | Primus Insights',
};

export const dynamic = 'force-dynamic';

export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-[#0D1117] text-white px-6 md:px-10 py-8">
      {/* Top Bar Navigation */}
      <div className="mb-6 pb-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-[#FF3366]"
            style={{ fontFamily: 'Neue Machina, sans-serif' }}
          >
            PRIMUS INSIGHTS
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/pro" className="text-xs text-zinc-400 hover:text-white transition">
              Pro Terminal
            </Link>
            <Link href="/research" className="text-xs text-zinc-400 hover:text-white transition">
              Research
            </Link>
            <Link href="/settings" className="text-xs text-zinc-400 hover:text-white transition">
              Settings
            </Link>
          </div>
        </div>
      </div>

      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
            Institutional Reports
          </h1>
          <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-xl">
            Download ready-to-share reports generated from Primus smart money, derivatives, and AI
            narrative engines. Perfect for desks, committees, and end-of-week reviews.
          </p>
        </div>
        <span className="text-[11px] text-zinc-500">Exports: CSV today · PDF soon</span>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ReportCard
            title="Weekly Smart Money Digest"
            description="Top whale flows, net positioning shifts, and entity-level behavior across labeled funds and exchanges."
            href="/api/reports/weekly"
            badge="Whales"
          />
          <ReportCard
            title="Derivatives Edge Report"
            description="Funding, open interest, and basis snapshots with regime tags for carry, squeeze, and liquidation risk."
            href="/api/indicators/funding-rates"
            badge="Derivatives"
          />
          <ReportCard
            title="Liquidation Heatmap Snapshot"
            description="Stacked liquidation clusters and notional size around key levels, ideal for risk meetings."
            href="/api/indicators/index-performance"
            badge="Risk"
          />
          <ReportCard
            title="AI Outlook & Regimes"
            description="AI-driven confidence, trend regimes, and narrative summaries for your watchlist assets."
            href="/api/indicators/sol-price"
            badge="AI"
          />
        </div>

        <div className="lg:col-span-1">
          <AINarrativeFeed />
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-zinc-200 mb-2">
          How to integrate reports into your workflow
        </h2>
        <p className="text-xs text-zinc-400 max-w-2xl">
          Use these exports as attachments in internal notes, LP updates, or risk check-ins. For
          fully branded PDFs and custom baskets, connect with us via the Pro terminal or your
          account representative.
        </p>
      </section>
    </main>
  );
}
