'use client';

import TopBar from '@/components/research/TopBar';
import CollapsiblePanel from '@/components/research/CollapsiblePanel';
import MacroOverview from '@/components/research/panels/MacroOverview';
import FundingBasis from '@/components/research/panels/FundingBasis';
import SmartMoneyFlows from '@/components/research/panels/SmartMoneyFlows';
import LiquidityOrderbook from '@/components/research/panels/LiquidityOrderbook';
import OnChainRisk from '@/components/research/panels/OnChainRisk';
import AlphaModules from '@/components/research/panels/AlphaModules';

export default function ResearchTerminal() {
  return (
    <>
      <TopBar />
      <main className="main-content">
        <div className="full-bleed">
          {/* Macro Overview */}
          <CollapsiblePanel title="MACRO OVERVIEW" defaultOpen={true}>
            <MacroOverview />
          </CollapsiblePanel>

          {/* Funding & Basis */}
          <CollapsiblePanel title="FUNDING & BASIS" defaultOpen={true}>
            <FundingBasis />
          </CollapsiblePanel>

          {/* Smart Money Flows */}
          <CollapsiblePanel title="SMART MONEY FLOWS" defaultOpen={true}>
            <SmartMoneyFlows />
          </CollapsiblePanel>

          {/* Liquidity & Orderbook */}
          <CollapsiblePanel title="LIQUIDITY & ORDERBOOK" defaultOpen={false}>
            <LiquidityOrderbook />
          </CollapsiblePanel>

          {/* On-Chain Risk Metrics */}
          <CollapsiblePanel title="ON-CHAIN RISK METRICS" defaultOpen={false}>
            <OnChainRisk />
          </CollapsiblePanel>

          {/* Alpha Modules (Locked) */}
          <CollapsiblePanel title="ALPHA MODULES (INSTITUTIONAL)" defaultOpen={false}>
            <AlphaModules />
          </CollapsiblePanel>
        </div>

        {/* Footer */}
        <div className="p-8 text-center text-xs text-[--text-muted] border-t border-[--border] mt-8">
          <p>PRIMUSQUANT™ — Institutional-Grade Solana Research Terminal</p>
          <p className="mt-2">
            Bloomberg Terminal of Solana | Used by 10k+ Degens & Institutions
          </p>
          <p className="mt-4 opacity-50">
            Data delayed by 15 seconds | Not financial advice | Do your own research
          </p>
        </div>
      </main>
    </>
  );
}
