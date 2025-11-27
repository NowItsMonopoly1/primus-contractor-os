'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type CollapsiblePanelProps = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export default function CollapsiblePanel({
  title,
  children,
  defaultOpen = true,
}: CollapsiblePanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-white/10 mb-2 bg-[#11131A]">
      <div
        className="flex h-12 cursor-pointer items-center justify-between px-4 transition-all hover:bg-white/5 hover:border-l-4 hover:border-l-[#00FF99]"
        onClick={() => setOpen(!open)}
        role="button"
        aria-expanded={open}
        aria-label={`Toggle ${title} panel`}
      >
        <span className="font-['Neue_Machina'] text-sm uppercase tracking-wider text-[#00FF99]">
          {title}
        </span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/5"
          >
            <div className="p-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
