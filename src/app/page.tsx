'use client';

import React, { useState, useEffect } from 'react';
import PrimusQuantTerminal from '../components/PrimusQuantTerminal';
import ManifestoLoader from '../components/ManifestoLoader';

export default function Home() {
  // We default to true to show the loader
  const [showLoader, setShowLoader] = useState(true);
  const [fade, setFade] = useState(false);

  return (
    <main className="bg-[#050505] min-h-screen relative overflow-hidden">
      
      {/* LAYER 1: The Terminal (Always Mounted, running in background) */}
      <div className={`transition-opacity duration-1000 ${fade ? 'opacity-100' : 'opacity-0'}`}>
        <PrimusQuantTerminal />
      </div>

      {/* LAYER 2: The Manifesto Loader (Overlay) */}
      {showLoader && (
        <div className={`absolute inset-0 z-50 transition-opacity duration-1000 ${fade ? 'opacity-0' : 'opacity-100'}`}>
           <ManifestoLoader onComplete={() => {
             // 1. Trigger Fade Out
             setFade(true);
             // 2. Remove from DOM after fade completes (1s) to save resources
             setTimeout(() => setShowLoader(false), 1000);
           }} />
        </div>
      )}
      
    </main>
  );
}