export default function Home() {
  return (
    <main className="grid">
      <section className="card hero">
        <span style={{opacity:.75,fontSize:12,border:'1px solid var(--border)',padding:'6px 10px',borderRadius:999,display:'inline-block'}}>Emerald + Gold Enterprise Theme</span>
        <h1>AI-decoded whale intelligence with transparent, investor-grade scoring.</h1>
        <p>Track high-volume wallets, understand strategy patterns, and export ranked lists via API.</p>
        <div style={{display:'flex',gap:12,marginTop:10}}>
          <a className="btn primary" href="/wallets">Open Whale Tracking</a>
          <a className="btn" href="/analytics">Open Analytics</a>
        </div>
      </section>
      <section className="card">
        <h3 style={{marginTop:0}}>Pricing</h3>
        <div className="kpis">
          <div className="kpi"><small>Analyst</small><div>$28</div></div>
          <div className="kpi"><small>Quant</small><div>$249</div></div>
          <div className="kpi"><small>Enterprise</small><div>Custom</div></div>
          <div className="kpi"><small>Status</small><div>Private SaaS</div></div>
        </div>
      </section>
    </main>
  );
}
