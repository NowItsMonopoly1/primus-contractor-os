// src/components/pro/wallets/EntityTimeline.tsx

import { TimelineEvent } from "@/src/lib/entities/getEntityTimeline";
import {
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  DollarSign,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

type EntityTimelineProps = {
  events: TimelineEvent[];
};

export default function EntityTimeline({ events }: EntityTimelineProps) {
  return (
    <div className="bg-black border border-red-700/60 rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wide">
          Activity Timeline
        </h3>
        <div className="text-[10px] text-zinc-500">
          {events.length} events tracked
        </div>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {events.map((event, idx) => (
          <div
            key={idx}
            className="flex gap-3 pb-3 border-b border-zinc-800/50 last:border-0"
          >
            {/* Icon */}
            <div className="flex-shrink-0 mt-0.5">
              {getEventIcon(event.type, event.severity)}
            </div>

            {/* Content */}
            <div className="flex-1 space-y-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-xs text-zinc-200">{event.detail}</div>
                  {event.metadata && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {event.metadata.asset && (
                        <span className="text-[9px] text-zinc-500 bg-zinc-900/70 px-2 py-0.5 rounded">
                          {event.metadata.asset}
                        </span>
                      )}
                      {event.metadata.sizeUsd && (
                        <span className="text-[9px] text-zinc-500 bg-zinc-900/70 px-2 py-0.5 rounded">
                          ${formatUsd(event.metadata.sizeUsd)}
                        </span>
                      )}
                      {event.metadata.txHash && (
                        <a
                          href={`https://solscan.io/tx/${event.metadata.txHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[9px] text-[--cyan] hover:text-white bg-zinc-900/70 px-2 py-0.5 rounded transition"
                        >
                          View TX
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="text-[10px] text-zinc-500 font-mono">
                    {formatTimestamp(event.ts)}
                  </div>
                  {event.severity && (
                    <SeverityBadge severity={event.severity} />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function getEventIcon(
  type: TimelineEvent["type"],
  severity?: TimelineEvent["severity"]
) {
  const iconClass = severity === "danger" ? "text-[--negative]" : severity === "warning" ? "text-amber-400" : "text-[--cyan]";

  switch (type) {
    case "buy":
      return <TrendingUp size={16} className={iconClass} />;
    case "sell":
      return <TrendingDown size={16} className={iconClass} />;
    case "transfer":
      return <ArrowRightLeft size={16} className="text-zinc-400" />;
    case "funding":
      return <DollarSign size={16} className="text-violet-400" />;
    case "narrative":
      return <Sparkles size={16} className="text-emerald-400" />;
    case "alert":
      return <AlertTriangle size={16} className="text-amber-400" />;
    default:
      return <ArrowRightLeft size={16} className="text-zinc-400" />;
  }
}

function SeverityBadge({ severity }: { severity: "info" | "warning" | "danger" }) {
  const classes = {
    info: "bg-sky-500/20 text-sky-400",
    warning: "bg-amber-500/20 text-amber-400",
    danger: "bg-red-600/20 text-red-400",
  };

  return (
    <span
      className={`text-[9px] uppercase tracking-wide px-1.5 py-0.5 rounded ${classes[severity]}`}
    >
      {severity}
    </span>
  );
}

function formatTimestamp(ts: number): string {
  const now = Date.now();
  const diff = now - ts;

  const minutes = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3600_000);
  const days = Math.floor(diff / 86400_000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatUsd(value: number): string {
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M";
  if (value >= 1_000) return (value / 1_000).toFixed(1) + "K";
  return value.toFixed(0);
}
