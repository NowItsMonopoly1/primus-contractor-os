'use client';

import { Download, AlertTriangle, TrendingDown } from 'lucide-react';

const LIQUIDATION_LEVELS = [
  {
    price: 182.5,
    distance: -1.46,
    longLiq: 24.8,
    shortLiq: 2.1,
    totalLiq: 26.9,
    severity: 'critical',
  },
  {
    price: 180.0,
    distance: -2.81,
    longLiq: 42.3,
    shortLiq: 3.7,
    totalLiq: 46.0,
    severity: 'critical',
  },
  {
    price: 178.0,
    distance: -3.89,
    longLiq: 67.9,
    shortLiq: 5.2,
    totalLiq: 73.1,
    severity: 'extreme',
  },
  {
    price: 175.0,
    distance: -5.51,
    longLiq: 124.5,
    shortLiq: 8.9,
    totalLiq: 133.4,
    severity: 'extreme',
  },
  {
    price: 172.0,
    distance: -7.13,
    longLiq: 198.7,
    shortLiq: 12.3,
    totalLiq: 211.0,
    severity: 'catastrophic',
  },
];

const UPSIDE_LEVELS = [
  {
    price: 188.0,
    distance: +1.51,
    longLiq: 1.8,
    shortLiq: 18.4,
    totalLiq: 20.2,
    severity: 'moderate',
  },
  {
    price: 190.0,
    distance: +2.59,
    longLiq: 3.2,
    shortLiq: 34.7,
    totalLiq: 37.9,
    severity: 'high',
  },
  {
    price: 195.0,
    distance: +5.29,
    longLiq: 5.9,
    shortLiq: 78.2,
    totalLiq: 84.1,
    severity: 'critical',
  },
];

export default function LiquidationCascades() {
  const exportCSV = () => {
    const csv = [
      [
        'Price Level',
        'Distance %',
        'Long Liquidations',
        'Short Liquidations',
        'Total',
        'Severity',
      ].join(','),
      ...LIQUIDATION_LEVELS.map((l) =>
        [l.price, l.distance, l.longLiq, l.shortLiq, l.totalLiq, l.severity].join(',')
      ),
      ...UPSIDE_LEVELS.map((l) =>
        [l.price, l.distance, l.longLiq, l.shortLiq, l.totalLiq, l.severity].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `liquidation-cascades-${Date.now()}.csv`;
    a.click();
  };

  const currentPrice = 185.2;
  const nearestDownside = LIQUIDATION_LEVELS[0];
  const totalDownsideRisk = LIQUIDATION_LEVELS.reduce((sum, l) => sum + l.totalLiq, 0);

  return (
    <div className="relative">
      <button onClick={exportCSV} className="export-btn btn" title="Export CSV">
        <Download size={14} />
        <span className="ml-2">CSV</span>
      </button>

      {/* Summary KPIs */}
      <div className="kpi-grid mb-6">
        <div className="kpi-card">
          <div className="kpi-label">Current SOL Price</div>
          <div className="kpi-value">${currentPrice.toFixed(2)}</div>
          <div className="kpi-change positive">Live</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Nearest Cascade</div>
          <div className="kpi-value negative">${nearestDownside.price.toFixed(2)}</div>
          <div className="kpi-change negative">
            {nearestDownside.distance.toFixed(2)}% away
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Total Downside Risk</div>
          <div className="kpi-value negative">${totalDownsideRisk.toFixed(1)}M</div>
          <div className="kpi-change negative">Long liquidations</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Risk Level</div>
          <div className="kpi-value text-[--negative]">HIGH</div>
          <div className="kpi-change negative">Heavy leverage</div>
        </div>
      </div>

      {/* Downside Liquidation Levels */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--negative] flex items-center gap-2">
        <AlertTriangle size={14} />
        Downside Liquidation Cascades (Risk Levels)
      </div>

      <table className="mb-8">
        <thead>
          <tr>
            <th>Price Level</th>
            <th className="text-right">Distance</th>
            <th className="text-right">Long Liq.</th>
            <th className="text-right">Short Liq.</th>
            <th className="text-right">Total Cascade</th>
            <th>Severity</th>
            <th>Impact</th>
          </tr>
        </thead>
        <tbody>
          {LIQUIDATION_LEVELS.map((level, idx) => {
            const severityColor =
              level.severity === 'catastrophic'
                ? 'text-[--negative] font-bold'
                : level.severity === 'extreme'
                ? 'text-[--negative]'
                : level.severity === 'critical'
                ? 'text-[--neutral]'
                : 'text-[--text-muted]';

            return (
              <tr key={idx} className="cursor-pointer hover:bg-[--red-10]">
                <td className="font-mono font-bold text-lg">${level.price.toFixed(2)}</td>
                <td className={`text-right font-mono negative`}>{level.distance.toFixed(2)}%</td>
                <td className="text-right font-mono font-bold negative">
                  ${level.longLiq.toFixed(1)}M
                </td>
                <td className="text-right font-mono text-[--text-muted]">
                  ${level.shortLiq.toFixed(1)}M
                </td>
                <td className="text-right font-mono font-bold text-lg">
                  ${level.totalLiq.toFixed(1)}M
                </td>
                <td>
                  <span
                    className={`px-2 py-1 text-xs rounded-[--radius] uppercase font-bold ${
                      level.severity === 'catastrophic'
                        ? 'bg-[--red-20] text-[--negative]'
                        : level.severity === 'extreme'
                        ? 'bg-[--red-20] text-[--negative]'
                        : 'bg-[--red-10] text-[--neutral]'
                    }`}
                  >
                    {level.severity}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-4 rounded-sm ${
                          i < (level.severity === 'catastrophic' ? 5 : level.severity === 'extreme' ? 4 : 3)
                            ? 'bg-[--negative]'
                            : 'bg-[--border]'
                        }`}
                      />
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Upside Short Squeeze Levels */}
      <div className="mb-4 text-xs uppercase tracking-wider text-[--positive] flex items-center gap-2">
        <TrendingDown size={14} className="rotate-180" />
        Upside Short Squeeze Levels
      </div>

      <table>
        <thead>
          <tr>
            <th>Price Level</th>
            <th className="text-right">Distance</th>
            <th className="text-right">Short Liq.</th>
            <th className="text-right">Total Cascade</th>
            <th>Severity</th>
          </tr>
        </thead>
        <tbody>
          {UPSIDE_LEVELS.map((level, idx) => (
            <tr key={idx} className="cursor-pointer hover:bg-[--red-10]">
              <td className="font-mono font-bold text-lg">${level.price.toFixed(2)}</td>
              <td className="text-right font-mono positive">+{level.distance.toFixed(2)}%</td>
              <td className="text-right font-mono font-bold positive">
                ${level.shortLiq.toFixed(1)}M
              </td>
              <td className="text-right font-mono font-bold text-lg">
                ${level.totalLiq.toFixed(1)}M
              </td>
              <td>
                <span
                  className={`px-2 py-1 text-xs rounded-[--radius] uppercase font-bold ${
                    level.severity === 'critical'
                      ? 'bg-[--cyan-20] text-[--cyan]'
                      : 'bg-[--red-10] text-[--text-muted]'
                  }`}
                >
                  {level.severity}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Critical Alert */}
      <div className="mt-6 p-6 border-2 border-[--negative] bg-[--red-10] rounded-[--radius-sm] pulse-red">
        <div className="flex items-start gap-4">
          <AlertTriangle size={32} className="text-[--negative] flex-shrink-0" />
          <div className="flex-1">
            <div className="text-lg font-bold text-[--negative] mb-2">
              ⚠️ CRITICAL LIQUIDATION ZONE APPROACHING
            </div>
            <div className="text-sm text-[--text] mb-3">
              $211M in long liquidations will trigger if SOL drops to <span className="font-bold">$172.00</span> (-7.13%).
              Expect extreme volatility and cascading stop losses.
            </div>
            <div className="flex items-center gap-4">
              <div className="text-xs">
                <span className="text-[--text-muted]">Recommended Action:</span>{' '}
                <span className="font-bold text-[--text]">Reduce leverage, set tight stops</span>
              </div>
              <button className="btn btn-primary ml-auto">Set Price Alert</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
