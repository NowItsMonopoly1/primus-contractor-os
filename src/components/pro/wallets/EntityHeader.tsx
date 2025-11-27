// src/components/pro/wallets/EntityHeader.tsx

import { EntityProfile } from "@/src/lib/entities/getEntity";
import { getScoreTier } from "@/src/lib/entities/score";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

type EntityHeaderProps = {
  profile: EntityProfile;
  score: number;
};

export default function EntityHeader({ profile, score }: EntityHeaderProps) {
  const scoreTier = getScoreTier(score);

  return (
    <header className="space-y-4">
      {/* Back Navigation */}
      <Link
        href="/pro"
        className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition"
      >
        <ArrowLeft size={14} />
        Back to Terminal
      </Link>

      {/* Entity Name & Description */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <h1
            className="text-3xl md:text-4xl font-bold text-[#FF3366]"
            style={{ fontFamily: "Neue Machina, sans-serif" }}
          >
            {profile.name}
          </h1>
          <div className="flex items-center gap-3">
            {/* Smart Money Score Badge */}
            <div
              className="flex flex-col items-end px-4 py-2 rounded-lg border"
              style={{
                borderColor: scoreTier.color,
                backgroundColor: `${scoreTier.color}15`,
              }}
            >
              <div className="text-[10px] uppercase tracking-wide text-zinc-400">
                Smart Money Score
              </div>
              <div
                className="text-2xl font-bold font-mono"
                style={{ color: scoreTier.color }}
              >
                {score}
              </div>
              <div className="text-[10px] font-medium" style={{ color: scoreTier.color }}>
                {scoreTier.tier}
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-zinc-400 max-w-3xl">{profile.description}</p>

        {/* Labels */}
        <div className="flex flex-wrap gap-2">
          {profile.labels.map((label) => (
            <span
              key={label}
              className="text-[10px] uppercase tracking-wide px-2 py-1 rounded bg-zinc-900/70 border border-zinc-800 text-zinc-400"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Wallet Addresses */}
      <div className="bg-black border border-red-700/60 rounded-lg p-4 space-y-3">
        <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
          Tracked Wallets
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500">Main Wallet</div>
              <div className="font-mono text-xs text-zinc-200">{profile.mainWallet}</div>
            </div>
            <a
              href={`https://solscan.io/account/${profile.mainWallet}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[--cyan] hover:text-white transition"
            >
              <ExternalLink size={14} />
            </a>
          </div>

          {profile.linkedWallets.length > 0 && (
            <>
              <div className="h-px bg-zinc-800" />
              <div className="space-y-2">
                <div className="text-[10px] text-zinc-500">Linked Wallets</div>
                {profile.linkedWallets.map((wallet, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="font-mono text-xs text-zinc-300">{wallet}</div>
                    <a
                      href={`https://solscan.io/account/${wallet}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-500 hover:text-[--cyan] transition"
                    >
                      <ExternalLink size={12} />
                    </a>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Score Description */}
      <div className="bg-zinc-950/70 border border-zinc-800 rounded-lg p-3">
        <p className="text-xs text-zinc-400">{scoreTier.description}</p>
      </div>
    </header>
  );
}
