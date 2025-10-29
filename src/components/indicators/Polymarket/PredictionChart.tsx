'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { PolymarketEvent } from '@/src/lib/indicatorsApi';

type Props = {
  data: PolymarketEvent[];
};

export default function PredictionChart({ data }: Props) {
  const chartData = data
    .sort((a, b) => b.volume24h - a.volume24h)
    .slice(0, 5)
    .map((event) => ({
      name: event.title.length > 30 ? event.title.slice(0, 30) + '...' : event.title,
      probability: event.yesPrice * 100,
      volume: event.volume24h / 1000, // Convert to K
    }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            type="number"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            stroke="rgba(255,255,255,0.3)"
            label={{ value: 'YES Probability (%)', position: 'bottom', fill: 'rgba(255,255,255,0.7)' }}
            domain={[0, 100]}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 10 }}
            stroke="rgba(255,255,255,0.3)"
            width={150}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(13, 30, 23, 0.95)',
              border: '1px solid rgba(0, 255, 65, 0.3)',
              borderRadius: '4px',
            }}
            labelStyle={{ color: '#00FF41' }}
            formatter={(value: number, name: string) => {
              if (name === 'probability') return [`${value.toFixed(1)}%`, 'YES Probability'];
              return [`$${value.toFixed(0)}K`, '24h Volume'];
            }}
          />
          <Bar dataKey="probability" fill="#00FF41" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
