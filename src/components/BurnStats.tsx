'use client';
import React from 'react';
import { Flame } from 'lucide-react';

const BurnStats = () => {
  return (
    <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
      <Flame size={10} className="text-orange-500" />
      <span>BURN: 2.4M</span>
    </div>
  );
};

export default BurnStats;