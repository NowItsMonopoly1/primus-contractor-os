// src/app/pricing/page.tsx
export const metadata = { title: 'Pricing – Primus Insights' };

export default function Pricing(){
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold">Pricing</h1>
      <p className="opacity-70 mt-2">Institutional-grade SaaS. No Discord/Telegram — Primus platform only.</p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <Plan
          name="Analyst"
          price="$28"
          period="/month"
          features={[
            "Top wallets feed (curated)",
            "AI narratives",
            "Exportable reports",
          ]}
          ctaLabel="Start with $28"
          href="/signup?plan=analyst"
        />
        <Plan
          name="Quant"
          price="$249"
          period="/month"
          features={[
            "All Analyst features",
            "API access + rate limits",
            "Backtests & cohorts",
          ]}
          ctaLabel="Request Access"
          href="/contact?plan=quant"
        />
        <Plan
          name="Enterprise"
          price="Custom"
          features={[
            "SLAs & SSO",
            "Custom data sources",
            "Private reports",
          ]}
          ctaLabel="Talk to Sales"
          href="/contact?plan=enterprise"
        />
      </div>
    </main>
  );
}

function Plan({name, price, period, features, ctaLabel, href}:{name:string; price:string; period?:string; features:string[]; ctaLabel:string; href:string}){
  return (
    <div className="rounded-2xl border border-emerald-800/40 bg-emerald-900/10 p-6">
      <div className="text-xl font-medium">{name}</div>
      <div className="mt-3 text-3xl font-semibold text-emerald-300">{price} {period && <span className="text-base opacity-70">{period}</span>}</div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map(f=> <li key={f}>• {f}</li>)}
      </ul>
      <a href={href} className="inline-block mt-6 rounded-xl border border-emerald-700/50 px-4 py-2 hover:bg-emerald-900/30">{ctaLabel}</a>
    </div>
  );
}
