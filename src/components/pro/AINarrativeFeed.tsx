'use client';

import { getMockNarratives } from '@/src/lib/ai/narratives';

export default function AINarrativeFeed() {
  const narratives = getMockNarratives();

  return (
    <div className="bg-black border border-red-600 rounded-xl p-4 space-y-3">
      <h3 className="text-red-400 text-sm font-semibold tracking-wide uppercase">
        AI Narratives
      </h3>
      <p className="text-xs text-zinc-400">
        Why this setup matters – synthesized from whales, funding, liquidations and AI confidence.
      </p>
      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
        {narratives.map((n) => (
          <article
            key={n.id}
            className="bg-zinc-950/70 border border-zinc-800 rounded-lg px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="text-xs font-semibold text-zinc-100">{n.title}</h4>
              <span
                className={[
                  'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium',
                  n.severity === 'danger' && 'bg-red-600/20 text-red-400',
                  n.severity === 'warning' && 'bg-amber-500/20 text-amber-300',
                  n.severity === 'info' && 'bg-emerald-500/15 text-emerald-300',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {n.severity.toUpperCase()}
              </span>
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
    </div>
  );
}
