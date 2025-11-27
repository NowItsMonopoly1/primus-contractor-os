'use client';

import { useState } from 'react';
import TopBarPro from '@/src/components/pro/TopBarPro';
import PaywallOverlay from '@/src/components/pro/PaywallOverlay';
import CollapsiblePanel from '@/src/components/pro/CollapsiblePanel';
import SmartMoneyTracker from '@/src/components/pro/panels/SmartMoneyTracker';
import FundingEdge from '@/src/components/pro/panels/FundingEdge';
import LiquidationCascades from '@/src/components/pro/panels/LiquidationCascades';
import AIAlphaSignal from '@/src/components/pro/panels/AIAlphaSignal';
import AINarrativeFeed from '@/src/components/pro/AINarrativeFeed';
import { Download, Zap } from 'lucide-react';

export default function ProTerminal() {
  const [isConnected, setIsConnected] = useState(false);

  const handleConnectWallet = () => {
    // In production, this would integrate with @solana/wallet-adapter-react
    setIsConnected(true);
  };

  const handleExportAll = () => {
    alert('Export All feature: Downloads CSV/PDF of all panels. Coming in Pro version!');
  };

  return (
    <>
      <TopBarPro onConnectWallet={handleConnectWallet} isConnected={isConnected} />

      {!isConnected && <PaywallOverlay onConnect={handleConnectWallet} />}

      <main className="main-content">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left column: Main panels (8 cols on large screens) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Smart Money Tracker */}
            <CollapsiblePanel title="SMART MONEY TRACKER" isPro defaultOpen={true}>
              <SmartMoneyTracker />
            </CollapsiblePanel>

            {/* Funding Edge */}
            <CollapsiblePanel title="FUNDING EDGE" isPro defaultOpen={true}>
              <FundingEdge />
            </CollapsiblePanel>

            {/* Liquidation Cascades */}
            <CollapsiblePanel title="LIQUIDATION CASCADES" isPro defaultOpen={true}>
              <LiquidationCascades />
            </CollapsiblePanel>

            {/* AI Alpha Signal */}
            <CollapsiblePanel title="AI ALPHA SIGNAL" isPro defaultOpen={true}>
              <AIAlphaSignal />
            </CollapsiblePanel>
          </div>

          {/* Right column: AI Narrative Feed (4 cols on large screens) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-20">
              <AINarrativeFeed />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Fixed Bar */}
      <div className="bottom-bar">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="live-dot" />
            <span className="text-xs font-bold">LIVE DATA</span>
          </div>
          <div className="text-xs text-[--text-muted]">
            Last updated: <span className="font-mono">{new Date().toLocaleTimeString()}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={handleExportAll} className="btn flex items-center gap-2">
            <Download size={14} />
            Export All (CSV + PDF)
          </button>

          {!isConnected && (
            <>
              <div className="h-6 w-px bg-[--border]" />
              <button onClick={handleConnectWallet} className="btn btn-primary flex items-center gap-2">
                <Zap size={14} />
                Upgrade to Pro • $99/mo
              </button>
              <button onClick={handleConnectWallet} className="btn">
                7-Day Free Trial
              </button>
            </>
          )}

          {isConnected && (
            <div className="text-xs text-[--text-muted]">
              Pro plan active • <span className="text-[--cyan]">Unlimited access</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
