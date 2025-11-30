'use client';

import dynamic from 'next/dynamic';

const PrimusQuantTerminal = dynamic(() => import('../components/PrimusQuantTerminal'), { ssr: false });

export default function Home() {
  return <PrimusQuantTerminal />;
}
