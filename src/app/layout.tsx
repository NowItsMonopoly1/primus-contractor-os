// src/app/layout.tsx
import '../styles/globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PrimusQuant – The Solana Quant Intelligence Terminal',
  description:
    'PrimusQuant is the institutional Solana quant intelligence terminal for smart money flows, derivatives regimes, and AI trading signals.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="pq-bg">{children}</body>
    </html>
  );
}
