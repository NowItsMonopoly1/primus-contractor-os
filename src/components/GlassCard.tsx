import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  title?: string;
  icon?: React.ElementType;
  action?: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const GlassCard = ({ children, title, icon: Icon, action, className = '', noPadding = false }: GlassCardProps) => (
  <div className={`bg-[#0a0a0a] border border-gray-800 rounded-sm flex flex-col overflow-hidden h-full shadow-sm ${className}`}>
    {title && (
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800 bg-[#0f0f0f] shrink-0">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={12} className="text-gray-500" />}
          <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">{title}</span>
        </div>
        {action && <div className="flex items-center">{action}</div>}
      </div>
    )}
    <div className={`flex-1 min-h-0 ${noPadding ? '' : 'p-2'} overflow-auto scrollbar-thin scrollbar-thumb-gray-800`}>
      {children}
    </div>
  </div>
);