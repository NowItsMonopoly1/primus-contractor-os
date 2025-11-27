'use client';

import { Lock, Zap, TrendingUp, Shield } from 'lucide-react';

type PaywallOverlayProps = {
  onConnect: () => void;
};

export default function PaywallOverlay({ onConnect }: PaywallOverlayProps) {
  return (
    <div className="paywall">
      <div className="paywall-content">
        <Lock size={64} className="mx-auto text-[--red] mb-6" />

        <h1 className="text-3xl font-bold text-[--text] mb-3">
          INSTITUTIONAL INTELLIGENCE
        </h1>

        <p className="text-lg text-[--text-muted] mb-8">
          Connect your wallet to access Primus Insights Pro
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8 text-left">
          <div className="p-4 bg-[--bg] border border-[--border] rounded-[--radius-sm]">
            <Zap size={20} className="text-[--red] mb-2" />
            <div className="text-sm font-bold text-[--text] mb-1">
              Real-Time Whale Tracking
            </div>
            <div className="text-xs text-[--text-muted]">
              50 labeled wallets: a16z, Jump, Saylor, Galaxy
            </div>
          </div>

          <div className="p-4 bg-[--bg] border border-[--border] rounded-[--radius-sm]">
            <TrendingUp size={20} className="text-[--red] mb-2" />
            <div className="text-sm font-bold text-[--text] mb-1">AI Alpha Signals</div>
            <div className="text-xs text-[--text-muted]">
              84% accuracy, +23% avg return per trade
            </div>
          </div>

          <div className="p-4 bg-[--bg] border border-[--border] rounded-[--radius-sm]">
            <Shield size={20} className="text-[--red] mb-2" />
            <div className="text-sm font-bold text-[--text] mb-1">
              Liquidation Cascades
            </div>
            <div className="text-xs text-[--text-muted]">
              See exact price levels before they hit
            </div>
          </div>

          <div className="p-4 bg-[--bg] border border-[--border] rounded-[--radius-sm]">
            <Zap size={20} className="text-[--red] mb-2" />
            <div className="text-sm font-bold text-[--text] mb-1">Telegram Alerts</div>
            <div className="text-xs text-[--text-muted]">
              Instant push when whales move {'>'}$1M
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button onClick={onConnect} className="btn btn-primary w-full text-lg h-14 pulse-red">
            Connect Wallet to Start 7-Day Trial
          </button>

          <div className="text-center">
            <div className="text-2xl font-bold text-[--red] mb-1">$99/month</div>
            <div className="text-sm text-[--text-muted]">
              Cancel anytime • Used by 2,400+ institutions
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[--border]">
          <div className="text-xs text-[--text-muted] text-center">
            🔥 <span className="text-[--red] font-bold">487 traders</span> joined in the last 7
            days
          </div>
        </div>
      </div>
    </div>
  );
}
