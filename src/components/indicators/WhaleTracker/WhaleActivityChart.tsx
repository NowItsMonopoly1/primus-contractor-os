'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { WhaleActivity } from '@/src/lib/indicatorsApi';

type Props = {
  data: WhaleActivity[];
};

export default function WhaleActivityChart({ data }: Props) {
  // Aggregate by action
  const actionCounts = data.reduce((acc, activity) => {
    acc[activity.action] = (acc[activity.action] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(actionCounts).map(([action, count]) => ({
    name: action.replace('_', ' ').toUpperCase(),
    value: count,
  }));

  const COLORS = {
    BUY: '#00FF41',
    SELL: '#FF4444',
    'PROVIDE LIQUIDITY': '#FFD700',
    'REMOVE LIQUIDITY': '#FF8C00',
  };

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#888888'} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(13, 30, 23, 0.95)',
              border: '1px solid rgba(0, 255, 65, 0.3)',
              borderRadius: '4px',
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px' }}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
