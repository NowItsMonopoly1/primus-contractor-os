'use client';

import { Lock, Zap, TrendingUp, BarChart3, Target } from 'lucide-react';

export default function AlphaModules() {
  const alphaModules = [
    {
      name: 'Sector Rotation Heatmap',
      description: 'Real-time capital flow tracking across DeFi, NFT, Gaming sectors',
      icon: BarChart3,
      tier: 'Institutional',
    },
    {
      name: 'Cross-Chain Correlation Matrix',
      description: 'SOL vs ETH, BTC, AVAX with predictive signals',
      icon: TrendingUp,
      tier: 'Institutional',
    },
    {
      name: 'Solana Exposure Portfolio Tracker',
      description: 'Track positions across protocols with risk scoring',
      icon: Target,
      tier: 'Institutional',
    },
    {
      name: 'Custom Indicator Builder',
      description: 'Build proprietary indicators with SQL-like queries',
      icon: Zap,
      tier: 'Enterprise',
    },
  ];

  return (
    <div className="relative locked">
      {/* Locked Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm z-10 flex items-center justify-center">
        <div className="text-center p-8 bg-[--panel] border-2 border-[--mint] rounded-[--radius-sm] max-w-lg">
          <Lock size={48} className="mx-auto text-[--mint] mb-4" />
          <h3 className="text-2xl font-bold text-[--text] mb-2">INSTITUTIONAL ACCESS REQUIRED</h3>
          <p className="text-[--text-muted] mb-6">
            Advanced alpha modules available to institutional subscribers
          </p>
          <div className="flex gap-3 justify-center">
            <button className="btn btn-primary">Join Waitlist (500 Spots)</button>
            <button className="btn">Learn More</button>
          </div>
          <div className="mt-4 text-xs text-[--text-muted]">
            🎁 First 100 users get 500 free SOL credits
          </div>
        </div>
      </div>

      {/* Alpha Modules Preview (blurred) */}
      <div className="grid grid-cols-2 gap-4 opacity-40">
        {alphaModules.map((module, idx) => {
          const Icon = module.icon;
          return (
            <div key={idx} className="p-6 border border-[--border] rounded-[--radius-sm] bg-[--panel]">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-[--mint-10] rounded-[--radius]">
                  <Icon size={24} className="text-[--mint]" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-[--text] mb-1">{module.name}</h4>
                  <span className="text-xs px-2 py-1 bg-[--purple-20] text-[--purple] rounded-[--radius]">
                    {module.tier}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[--text-muted]">{module.description}</p>

              {/* Fake data visualization */}
              <div className="mt-4 h-24 bg-gradient-to-br from-[--mint-10] to-[--purple-20] rounded-[--radius] flex items-center justify-center">
                <div className="text-xs text-[--text-muted]">Preview unavailable</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pricing Teaser */}
      <div className="mt-6 p-6 border-2 border-[--purple] bg-[--purple-20] rounded-[--radius-sm] opacity-40">
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="text-xs uppercase tracking-wider text-[--text-muted] mb-2">Retail</div>
            <div className="text-2xl font-bold text-[--text] mb-1">$49/mo</div>
            <ul className="text-xs text-[--text-muted] space-y-1">
              <li>✓ Basic indicators</li>
              <li>✓ 15-min data refresh</li>
              <li>✓ Email alerts</li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[--mint] mb-2">Institutional</div>
            <div className="text-2xl font-bold text-[--mint] mb-1">$499/mo</div>
            <ul className="text-xs text-[--text-muted] space-y-1">
              <li>✓ All alpha modules</li>
              <li>✓ Real-time data</li>
              <li>✓ API access</li>
              <li>✓ Custom alerts</li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[--purple] mb-2">Enterprise</div>
            <div className="text-2xl font-bold text-[--purple] mb-1">Custom</div>
            <ul className="text-xs text-[--text-muted] space-y-1">
              <li>✓ White-label solution</li>
              <li>✓ On-premise deployment</li>
              <li>✓ Dedicated support</li>
              <li>✓ Custom indicators</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
