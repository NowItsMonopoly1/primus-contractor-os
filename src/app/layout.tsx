import './globals.css';
import '../styles/globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Primus Insights — Institutional Wallet Intelligence',
  description: 'AI-decoded on-chain intelligence with transparent scoring.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <nav className="nav">
            <div className="logo"><div className="badge">P</div>Primus <span style={{opacity:.7,marginLeft:6}}>Insights</span></div>
            <div style={{display:'flex',gap:10}}>
              <a className="btn" href="/wallets">Wallets</a>
              <a className="btn" href="/analytics">Analytics</a>
              <a className="btn" href="/pricing">Pricing</a>
            </div>
          </nav>
          {children}
          <footer className="footer">© {new Date().getFullYear()} Primus Systems</footer>
        </div>
      </body>
    </html>
  );
}
