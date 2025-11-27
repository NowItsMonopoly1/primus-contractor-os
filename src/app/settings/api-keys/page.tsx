// src/app/settings/api-keys/page.tsx

import ApiKeyManager from "@/src/components/settings/ApiKeyManager";
import Link from "next/link";

export const metadata = {
  title: "API Keys | Settings | Primus Insights",
};

export default function ApiKeysPage() {
  return (
    <main className="min-h-screen bg-[#0D1117] text-white px-6 md:px-10 py-8">
      {/* Top Bar Navigation */}
      <div className="mb-6 pb-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-[#FF3366]"
            style={{ fontFamily: "Neue Machina, sans-serif" }}
          >
            PRIMUS INSIGHTS
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/pro" className="text-xs text-zinc-400 hover:text-white transition">
              Pro Terminal
            </Link>
            <Link href="/settings" className="text-xs text-zinc-400 hover:text-white transition">
              Settings
            </Link>
          </div>
        </div>
      </div>

      <header className="mb-8">
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight">API Keys</h1>
        <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-xl">
          Generate API keys for programmatic access to Primus indicators, smart money flows, and
          AI signals. Use these keys in your trading bots, backtests, or data pipelines.
        </p>
      </header>

      <section className="max-w-3xl">
        <div className="bg-black border border-red-700/60 rounded-xl p-6 space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-red-300 uppercase tracking-wide mb-2">
              API Key Management
            </h2>
            <p className="text-xs text-zinc-400">
              API keys provide access to all Pro-tier endpoints. Keep your keys secure and never
              commit them to public repositories.
            </p>
          </div>

          <ApiKeyManager />

          <div className="pt-4 border-t border-zinc-800 space-y-3">
            <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
              Available Endpoints
            </h3>
            <div className="space-y-2">
              <div className="bg-zinc-950/70 border border-zinc-800 rounded p-3">
                <div className="flex items-center justify-between gap-4 mb-1">
                  <code className="text-[11px] font-mono text-[--cyan]">
                    GET /api/smart-money
                  </code>
                  <span className="text-[9px] uppercase tracking-wide px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    Live
                  </span>
                </div>
                <div className="text-[10px] text-zinc-500">
                  Top whale flows, net accumulation/distribution, confidence scores
                </div>
              </div>

              <div className="bg-zinc-950/70 border border-zinc-800 rounded p-3">
                <div className="flex items-center justify-between gap-4 mb-1">
                  <code className="text-[11px] font-mono text-[--cyan]">
                    GET /api/indicators/whale-tracker
                  </code>
                  <span className="text-[9px] uppercase tracking-wide px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    Live
                  </span>
                </div>
                <div className="text-[10px] text-zinc-500">
                  50 labeled wallet flows with entity attribution
                </div>
              </div>

              <div className="bg-zinc-950/70 border border-zinc-800 rounded p-3">
                <div className="flex items-center justify-between gap-4 mb-1">
                  <code className="text-[11px] font-mono text-[--cyan]">
                    GET /api/reports/weekly
                  </code>
                  <span className="text-[9px] uppercase tracking-wide px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    Live
                  </span>
                </div>
                <div className="text-[10px] text-zinc-500">
                  CSV export of weekly smart money digest with AI narratives
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
