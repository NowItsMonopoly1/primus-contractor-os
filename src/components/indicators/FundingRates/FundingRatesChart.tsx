'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { FundingRate } from '@/src/lib/indicatorsApi';

type Props = {
  data: FundingRate[];
};

export default function FundingRatesChart({ data }: Props) {
  const chartData = data.map((fr) => ({
    name: `${fr.exchange.toUpperCase()}\n${fr.symbol}`,
    rate: fr.rate * 100, // Convert to percentage
    predictedRate: fr.predictedRate ? fr.predictedRate * 100 : undefined,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(153, 69, 255, 0.1)" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#B0B0B0', fontSize: 11, fontFamily: 'Rajdhani, sans-serif' }}
            stroke="rgba(153, 69, 255, 0.3)"
          />
          <YAxis
            tick={{ fill: '#B0B0B0', fontSize: 12, fontFamily: 'Rajdhani, sans-serif' }}
            stroke="rgba(153, 69, 255, 0.3)"
            label={{ value: 'Rate (%)', angle: -90, position: 'insideLeft', fill: '#B0B0B0' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1A1F2E',
              border: '2px solid #9945FF',
              borderRadius: '4px',
            }}
            labelStyle={{ color: '#9945FF', fontFamily: 'Rajdhani, sans-serif', fontWeight: 600 }}
            formatter={(value: number) => [`${value.toFixed(4)}%`, 'Rate']}
          />
          <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.rate > 0 ? '#14F195' : entry.rate < 0 ? '#FF4D4F' : '#9945FF'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
