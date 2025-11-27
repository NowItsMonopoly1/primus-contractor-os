// src/components/pro/AINarrativeFeed.tsx

import { getLiveNarratives } from '@/src/lib/ai/narratives';

export const dynamic = 'force-dynamic'; // ensure fresh data on each load

export default async function AINarrativeFeed() {
  const narratives = await getLiveNarratives();

  return (
    <aside className="bg-black border border-red-600 rounded-xl p-4 space-y-3 sticky top-20 max-h-[420px]">
      <h3 className="text-red-400 text-sm font-semibold tracking-wide uppercase">
        AI Narratives
      </h3>
      <p className="text-xs text-zinc-400">
        Live synthesis across whales, funding, liquidations and AI signals – built
        for risk meetings and intraday context.
      </p>
      <div className="space-y-3 overflow-y-auto pr-1 max-h-[320px]">
        {narratives.map((n) => (
          <article
            key={n.id}
            className="bg-zinc-950/70 border border-zinc-800 rounded-lg px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="text-xs font-semibold text-zinc-100">
                {n.title}
              </h4>
              <SeverityBadge severity={n.severity} />
            </div>
            <p className="text-[11px] leading-snug text-zinc-300">{n.body}</p>
            {n.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {n.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[9px] uppercase tracking-wide text-zinc-500 bg-zinc-900/80 rounded px-1.5 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </aside>
  );
}

function SeverityBadge({ severity }: { severity: 'info' | 'warning' | 'danger' }) {
  const base =
    'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium';

  if (severity === 'danger') {
    return (
      <span className={`${base} bg-red-600/20 text-red-400`}>DANGER</span>
    );
  }
  if (severity === 'warning') {
    return (
      <span className={`${base} bg-amber-500/20 text-amber-300`}>WARNING</span>
    );
  }
  return (
    <span className={`${base} bg-sky-500/20 text-sky-300`}>INFO</span>
  );
}
