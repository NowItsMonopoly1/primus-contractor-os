// src/app/wallets/[id]/page.tsx
import { notFound } from 'next/navigation';

async function fetchWallet(id: string){
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/wallets/active`, { cache: 'no-store' });
  const data = await res.json();
  const row = data.wallets?.find((w:any)=> w.wallet === id);
  return row ?? null;
}

export default async function WalletPage({ params }: { params: { id: string } }) {
  const row = await fetchWallet(params.id);
  if (!row) notFound();

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Wallet {row.wallet}</h1>
      <p className="opacity-70">{row.label || '—'}</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <Metric k="Volume (24h)" v={`$${(row.vol24h/1e6).toFixed(2)}M`} />
        <Metric k="PnL (7d)" v={`$${(row.pnl7d/1e3).toFixed(1)}k`} />
        <Metric k="Alpha" v={row.alpha.toFixed(2)} />
        <Metric k="Consistency" v={(row.consistency*100).toFixed(0)+'%'} />
        <Metric k="Velocity" v={(row.velocity*100).toFixed(0)+'%'} />
        <Metric k="Efficiency" v={(row.efficiency*100).toFixed(0)+'%'} />
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-medium">Top Tokens</h2>
        <div className="flex gap-2 mt-3 flex-wrap">
          {(row.topTokens ?? []).map((t:string)=> (
            <span key={t} className="px-3 py-1 rounded-full border border-emerald-700/40 bg-emerald-900/20 text-emerald-200">{t}</span>
          ))}
        </div>
      </section>
    </main>
  );
}

function Metric({k,v}:{k:string; v:string}){
  return (
    <div className="rounded-xl border border-zinc-800 p-4 bg-zinc-900/40">
      <div className="text-sm opacity-70">{k}</div>
      <div className="text-lg font-medium">{v}</div>
    </div>
  );
}
