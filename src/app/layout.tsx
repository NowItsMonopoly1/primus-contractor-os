import './globals.css';
import '../styles/globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PrimusQuant — Institutional Intelligence Terminal',
  description: 'AI-decoded on-chain intelligence with transparent scoring.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="primus-theme">{children}</body>
    </html>
  );
}
