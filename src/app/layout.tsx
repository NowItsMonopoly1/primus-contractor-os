import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from 'next/font/google';
import "./globals.css"; // <--- THIS LINE IS MANDATORY

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PrimusQuant – The Solana Quant Intelligence Terminal',
  description:
    'PrimusQuant is the institutional Solana quant intelligence terminal for smart money flows, derivatives regimes, and AI trading signals.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="pq-bg antialiased">{children}</body>
    </html>
  );
}
