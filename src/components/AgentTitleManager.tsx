'use client';
import { useEffect } from 'react';

const AgentTitleManager = () => {
  useEffect(() => {
    const states = [
      "● HUNTING...",
      "● ANALYZING...",
      "● SIGNALS DETECTED",
      "◉ PRIMUS_CORE"
    ];
    let i = 0;
    const interval = setInterval(() => {
      document.title = states[i % states.length];
      i++;
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return null;
};

export default AgentTitleManager;