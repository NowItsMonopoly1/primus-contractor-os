'use client';

type ReportCardProps = {
  title: string;
  description: string;
  href?: string; // link to API or placeholder
  badge?: string;
};

export default function ReportCard({ title, description, href, badge }: ReportCardProps) {
  return (
    <div className="bg-black border border-red-700/70 rounded-xl p-4 flex flex-col justify-between gap-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-zinc-50">{title}</h3>
          {badge && (
            <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-red-600/20 text-red-300">
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-zinc-400 leading-snug">{description}</p>
      </div>
      {href && (
        <a
          href={href}
          className="inline-flex items-center justify-center mt-1 text-xs font-medium text-red-300 hover:text-white hover:bg-red-700/30 border border-red-700/60 rounded-lg px-3 py-1 transition-colors"
        >
          Download report
        </a>
      )}
    </div>
  );
}
