// src/components/pro/ProPanelsGrid.tsx
"use client";

import { useEffect, useState, ReactElement } from "react";
import CollapsiblePanel from "./CollapsiblePanel";
import SmartMoneyTracker from "./panels/SmartMoneyTracker";
import FundingEdge from "./panels/FundingEdge";
import LiquidationCascades from "./panels/LiquidationCascades";
import AIAlphaSignal from "./panels/AIAlphaSignal";

type PanelId = "smartMoney" | "funding" | "liquidations" | "aiAlpha";

type PanelConfig = {
  id: PanelId;
  label: string;
  component: ReactElement;
};

const PANELS: PanelConfig[] = [
  { id: "smartMoney", label: "SMART MONEY TRACKER", component: <SmartMoneyTracker /> },
  { id: "funding", label: "FUNDING EDGE", component: <FundingEdge /> },
  {
    id: "liquidations",
    label: "LIQUIDATION CASCADES",
    component: <LiquidationCascades />,
  },
  { id: "aiAlpha", label: "AI ALPHA SIGNAL", component: <AIAlphaSignal /> },
];

const STORAGE_KEY = "primus.pro.panelOrder.v1";

export default function ProPanelsGrid() {
  const [order, setOrder] = useState<PanelId[]>(() =>
    PANELS.map((p) => p.id)
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PanelId[];
        // basic sanity check
        if (Array.isArray(parsed) && parsed.length === PANELS.length) {
          setOrder(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // ignore quota / privacy issues
    }
  }, [order]);

  function movePanel(id: PanelId, direction: "up" | "down") {
    setOrder((prev) => {
      const idx = prev.indexOf(id);
      if (idx === -1) return prev;
      const target = direction === "up" ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
  }

  function resetLayout() {
    setOrder(PANELS.map((p) => p.id));
  }

  const orderedPanels = order
    .map((id) => PANELS.find((p) => p.id === id))
    .filter((p): p is PanelConfig => !!p);

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
          Terminal Layout
        </h2>
        <button
          type="button"
          onClick={resetLayout}
          className="text-[10px] text-zinc-400 hover:text-white border border-zinc-700/70 rounded px-2 py-1 transition-colors"
        >
          Reset layout
        </button>
      </header>
      <div className="space-y-4">
        {orderedPanels.map((panel, idx) => (
          <div key={panel.id} className="relative">
            <div className="absolute -left-8 top-4 flex flex-col gap-1 z-10">
              <button
                type="button"
                onClick={() => movePanel(panel.id, "up")}
                disabled={idx === 0}
                className="text-[10px] text-zinc-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-1"
                title="Move up"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => movePanel(panel.id, "down")}
                disabled={idx === orderedPanels.length - 1}
                className="text-[10px] text-zinc-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-1"
                title="Move down"
              >
                ↓
              </button>
            </div>
            <CollapsiblePanel title={panel.label} isPro defaultOpen={true}>
              {panel.component}
            </CollapsiblePanel>
          </div>
        ))}
      </div>
    </section>
  );
}
