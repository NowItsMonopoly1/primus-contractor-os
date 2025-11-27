import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D1117] text-white flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <h1
          className="text-6xl md:text-8xl font-bold text-[#FF3366] mb-6 tracking-tight"
          style={{ fontFamily: 'Neue Machina, sans-serif' }}
        >
          PRIMUS INSIGHTS
        </h1>
        <p className="text-2xl md:text-4xl text-[#00D4FF] mb-8 max-w-4xl">
          The only Solana terminal institutions pay for.
        </p>
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl">
          Labeled whale flows • Liquidation cascades • AI alpha signals • 84% confidence
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            href="/pro"
            className="bg-[#FF3366] hover:bg-[#FF3366]/90 text-white px-10 py-5 text-xl font-bold transition"
          >
            Access Pro Terminal – $99/mo (7-day free trial)
          </Link>
          <Link
            href="/research"
            className="border border-[#00D4FF] text-[#00D4FF] hover:bg-[#00D4FF]/10 px-10 py-5 text-xl font-bold transition"
          >
            Try Free Research Terminal
          </Link>
        </div>

        <p className="mt-12 text-gray-500">
          Used by Jump Trading, Galaxy Digital, and 487 serious allocators this week.
        </p>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 py-8 text-center text-gray-500">
        © 2025 Primus Systems LLC • Solana Intelligence for Institutions
      </div>
    </div>
  );
}
