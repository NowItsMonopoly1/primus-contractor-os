'use client';

import React, { useState, useEffect } from 'react';
import PrimusQuantTerminal from '../components/PrimusQuantTerminal';
import ManifestoLoader from '../components/ManifestoLoader';

export default function Home() {
  // Check if session has already loaded to avoid annoyance on refresh, 
  // OR enforce it every time for "Ritual". 
  // Per the framework "Cultural Propagation", we enforce the Ritual on first mount.
  const [loading, setLoading] = useState(true);

  return (
    <main className="bg-[#050505] min-h-screen">
      {loading ? (
        <ManifestoLoader onComplete={() => setLoading(false)} />
      ) : (
        <PrimusQuantTerminal />
      )}
    </main>
  );
}