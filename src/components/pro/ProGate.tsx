'use client';

import { motion } from 'framer-motion';
import { Lock, ShieldCheck, Zap, Activity } from 'lucide-react';
import Link from 'next/link';

export default function ProGate() {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
      {/* 1. Glassmorphic Blur Backdrop (The Tease) */}
      <div className="absolute inset-0 bg-[var(--pro-bg)]/80 backdrop-blur-md" style={{ WebkitBackdropFilter: "blur(12px)" }} />

      {/* 2. The Conversion Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 max-w-lg w-full bg-[var(--pro-card)] border border-[var(--pro-border)] shadow-2xl overflow-hidden"
      >
        {/* Red Risk Line (Top) */}
        <div className="h-1 w-full bg-gradient-to-r from-[var(--pro-red)] via-[var(--pro-red)] to-transparent" />

        <div className="p-8 text-center">
          {/* Icon */}
          <div className="mx-auto w-16 h-16 bg-[var(--pro-red)]/10 rounded-full flex items-center justify-center mb-6 border border-[var(--pro-red)]/20">
            <Lock className="w-8 h-8 text-[var(--pro-red)]" />
          </div>

          {/* Headline */}
          <h2 className="text-2xl font-mono font-bold text-white mb-2 tracking-tight">
            INSTITUTIONAL ACCESS RESTRICTED
          </h2>
          <p className="text-[var(--pro-muted)] text-sm mb-8 font-mono">
            Real-time whale synthesis, liquidation heatmaps, and AI alpha signals are reserved for Pro Tier members.
          </p>

          {/* Value Props Grid */}
          <div className="grid grid-cols-2 gap-4 text-left mb-8">
            <div className="flex items-start gap-3 p-3 bg-[var(--pro-bg)] border border-[var(--pro-border)] rounded-sm">
              <Zap className="w-4 h-4 text-[var(--pro-cyan)] mt-0.5" />
              <div>
                <div className="text-white text-xs font-bold font-mono">AI ALPHA SIGNALS</div>
                <div className="text-[var(--pro-muted)] text-[10px]">83.5% Win Rate Backtest</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-[var(--pro-bg)] border border-[var(--pro-border)] rounded-sm">
              <Activity className="w-4 h-4 text-[var(--pro-red)] mt-0.5" />
              <div>
                <div className="text-white text-xs font-bold font-mono">LIQ CASCADES</div>
                <div className="text-[var(--pro-muted)] text-[10px]">Prevent drawdown &gt;5%</div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Link href="/pricing" className="block w-full group relative overflow-hidden rounded-sm bg-white hover:bg-gray-100 transition-all duration-300 py-3">
             <div className="relative z-10 flex items-center justify-center gap-2">
               <span className="font-bold text-black font-mono tracking-wide">START 7-DAY FREE TRIAL</span>
               <span className="text-black/50 text-xs line-through font-mono">$149</span>
               <span className="text-[var(--pro-red)] font-bold text-xs">$99/MO</span>
             </div>
             {/* Hover Scan Effect */}
             <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-1000" />
          </Link>

          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-[var(--pro-muted)] font-mono">
            <ShieldCheck size={12} />
            <span>ENCRYPTED STRIPE CHECKOUT • CANCEL ANYTIME</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
