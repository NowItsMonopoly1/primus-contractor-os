'use client';

import { useState } from 'react';
import TopBarPro from '@/src/components/pro/TopBarPro';
import PaywallOverlay from '@/src/components/pro/PaywallOverlay';
import ProPanelsGrid from '@/src/components/pro/ProPanelsGrid';
import AINarrativeFeed from '@/src/components/pro/AINarrativeFeed';
import { Download, Zap } from 'lucide-react';

export const dynamic = 'force-dynamic';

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
          <div className="lg:col-span-8">
            <ProPanelsGrid />
          </div>

          {/* Right column: AI Narrative Feed (4 cols on large screens) */}
          <div className="lg:col-span-4">
            <AINarrativeFeed />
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
          <button type="button" onClick={handleExportAll} className="btn flex items-center gap-2">
            <Download size={14} />
            Export All (CSV + PDF)
          </button>

          {!isConnected && (
            <>
              <div className="h-6 w-px bg-[--border]" />
              <button type="button" onClick={handleConnectWallet} className="btn btn-primary flex items-center gap-2">
                <Zap size={14} />
                Upgrade to Pro • $99/mo
              </button>
              <button type="button" onClick={handleConnectWallet} className="btn">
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
