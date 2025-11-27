// src/components/pro/wallets/EntityBehaviorFingerprint.tsx

import { EntityFingerprint } from "@/src/lib/entities/fingerprint";
import { TrendingUp, TrendingDown, Activity, Target, Zap, Clock } from "lucide-react";

type EntityBehaviorFingerprintProps = {
  fp: EntityFingerprint;
};

export default function EntityBehaviorFingerprint({
  fp,
}: EntityBehaviorFingerprintProps) {
  return (
    <div className="bg-black border border-red-700/60 rounded-lg p-4 space-y-4">
      <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wide">
        Behavior Fingerprint
      </h3>
      <p className="text-[11px] text-zinc-400 leading-snug">
        Quantitative profile of trading patterns, position sizing, and market timing
        derived from on-chain flows.
      </p>

      <div className="space-y-3">
        {/* Accumulation Bias */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              {fp.accumulationBias > 0 ? (
                <TrendingUp size={14} className="text-[--cyan]" />
              ) : (
                <TrendingDown size={14} className="text-[--negative]" />
              )}
              Accumulation Bias
            </div>
            <div
              className={`text-xs font-mono font-bold ${
                fp.accumulationBias > 0 ? "text-[--cyan]" : "text-[--negative]"
              }`}
            >
              {fp.accumulationBias > 0 ? "+" : ""}
              {(fp.accumulationBias * 100).toFixed(0)}%
            </div>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
            <div
              className={`h-full ${
                fp.accumulationBias > 0 ? "bg-[--cyan]" : "bg-[--negative]"
              }`}
              style={{
                width: `${Math.abs(fp.accumulationBias) * 100}%`,
                marginLeft: fp.accumulationBias < 0 ? "auto" : "0",
              }}
            />
          </div>
        </div>

        {/* Dip Buyer Score */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Target size={14} className="text-emerald-400" />
              Dip Buyer Score
            </div>
            <div className="text-xs font-mono font-bold text-emerald-400">
              {(fp.dipBuyerScore * 100).toFixed(0)}%
            </div>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-400"
              style={{ width: `${fp.dipBuyerScore * 100}%` }}
            />
          </div>
          <div className="text-[10px] text-zinc-500">
            {fp.dipBuyerScore > 0.7
              ? "Strong dip buyer - waits for pullbacks"
              : fp.dipBuyerScore > 0.4
              ? "Moderate - buys both dips and strength"
              : "Weak - rarely buys dips"}
          </div>
        </div>

        {/* Chase Score */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Zap size={14} className="text-amber-400" />
              Breakout Chase Score
            </div>
            <div className="text-xs font-mono font-bold text-amber-400">
              {(fp.chaseScore * 100).toFixed(0)}%
            </div>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400"
              style={{ width: `${fp.chaseScore * 100}%` }}
            />
          </div>
          <div className="text-[10px] text-zinc-500">
            {fp.chaseScore > 0.7
              ? "High chase behavior - FOMO risk"
              : fp.chaseScore > 0.4
              ? "Balanced - some momentum following"
              : "Disciplined - avoids chasing"}
          </div>
        </div>

        {/* Funding Sensitivity */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Activity size={14} className="text-violet-400" />
              Funding Sensitivity
            </div>
            <div className="text-xs font-mono font-bold text-violet-400">
              {(fp.fundingSensitivity * 100).toFixed(0)}%
            </div>
          </div>
          <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-400"
              style={{ width: `${fp.fundingSensitivity * 100}%` }}
            />
          </div>
          <div className="text-[10px] text-zinc-500">
            Derivatives awareness and response to funding regimes
          </div>
        </div>

        {/* Categorical Traits */}
        <div className="pt-3 border-t border-zinc-800 space-y-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500">Liquidity Preference</div>
              <div className="text-xs font-medium text-zinc-200 capitalize">
                {fp.liquidityPreference}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500">Market Impact</div>
              <div className="text-xs font-medium text-zinc-200 capitalize">
                {fp.marketImpact}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500">Position Size</div>
              <div className="text-xs font-medium text-zinc-200 capitalize">
                {fp.positionSizeSignature}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500">Activity Pattern</div>
              <div className="text-xs font-medium text-zinc-200">
                {fp.activityPattern === "24/7"
                  ? "24/7 Trading"
                  : fp.activityPattern === "us-hours"
                  ? "US Hours"
                  : fp.activityPattern === "asia-hours"
                  ? "Asia Hours"
                  : "Sporadic"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
