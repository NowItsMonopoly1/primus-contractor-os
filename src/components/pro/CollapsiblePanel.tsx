'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type CollapsiblePanelProps = {
  title: string;
  children: React.ReactNode;
  isPro?: boolean;
  defaultOpen?: boolean;
};

export default function CollapsiblePanel({
  title,
  children,
  isPro = false,
  defaultOpen = true,
}: CollapsiblePanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-red-500/20 bg-[#161B22] mb-4">
      <div
        className="flex h-14 cursor-pointer items-center justify-between px-6 hover:bg-red-500/5 transition-all"
        onClick={() => setOpen(!open)}
        role="button"
        aria-expanded={open}
        aria-label={`Toggle ${title} panel`}
      >
        <div className="flex items-center gap-3">
          <span
            className="font-bold text-xl tracking-wider text-red-500"
            style={{ fontFamily: 'Neue Machina, sans-serif' }}
          >
            {title}
          </span>
          {isPro && <Lock size={16} className="text-red-500" />}
        </div>
        {open ? (
          <ChevronUp size={20} className="text-red-500" />
        ) : (
          <ChevronDown size={20} className="text-red-500" />
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-red-500/10"
          >
            <div className="p-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
