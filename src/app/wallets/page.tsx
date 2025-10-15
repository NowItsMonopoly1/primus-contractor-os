'use client'
import { useEffect, useMemo, useState } from 'react';
type Row = { addr:string; label:string; vol24h:number; pnl7d:number; alpha:number; consistency:number; velocity:number; efficiency:number; entropy:number; score:number; };
const fmt = (n:number, money=false)=> money ? '$'+Intl.NumberFormat('en',{notation:'compact'}).format(n) : Intl.NumberFormat('en',{notation:'compact'}).format(n);
export default function Wallets(){
  const [rows,setRows]=useState<Row[]>([]); const [loading,setLoading]=useState(true); const [narrative,setNarrative]=useState('');
  useEffect(()=>{(async()=>{
    setLoading(true);
    const r=await fetch('/api/wallets/active',{cache:'no-store'}); const j=await r.json(); setRows(j.wallets||[]); setLoading(false);
    const n=await fetch('/api/wallets/narrative',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ wallets:j.wallets||[] })});
    const nj=await n.json(); setNarrative(nj.narrative||'');
  })()},[]);
  const kpis=useMemo(()=>{const top=rows.slice(0,5);const vol=top.reduce((a,w)=>a+w.vol24h,0);const pnl=top.reduce((a,w)=>a+w.pnl7d,0);const alpha=top.length?top.reduce((a,w)=>a+w.alpha,0)/top.length:0;return{vol,pnl,alpha}},[rows]);
  return (<main className="grid">
    <section className="card"><h2 style={{marginTop:0}}>AI Whale Picks (Institutional)</h2>
      <p style={{opacity:.8}}>Score = 0.35·Z(vol24h)+0.25·Z(pnl7d)+0.15·Z(alpha)+0.10·Z(consistency)+0.07·Z(velocity)+0.05·Z(efficiency)+0.03·(1-entropy)</p>
      <div className="kpis" style={{marginTop:12}}>
        <div className="kpi"><small>Top-5 24h Vol</small><div>{fmt(kpis.vol,true)}</div></div>
        <div className="kpi"><small>Top-5 7d PnL</small><div>{fmt(kpis.pnl,true)}</div></div>
        <div className="kpi"><small>Avg Alpha</small><div>{kpis.alpha.toFixed(2)}</div></div>
        <div className="kpi"><small>Tracked</small><div>{fmt(rows.length)}</div></div>
      </div>
    </section>
    <section className="card"><h3 style={{marginTop:0}}>AI Narrative</h3>
      <div style={{fontFamily:'ui-monospace, Menlo, Consolas, monospace', background:'#0B1812', padding:12, borderRadius:12, border:'1px solid var(--border)'}}>{loading?'Generating…':narrative||'—'}</div>
    </section>
    <section className="card" style={{overflow:'auto'}}><h3 style={{marginTop:0}}>Active High-Volume Wallets</h3>
      <table><thead><tr>
        <th>Rank</th><th>Wallet</th><th style={{textAlign:'right'}}>Vol 24h</th><th style={{textAlign:'right'}}>PnL 7d</th>
        <th style={{textAlign:'right'}}>Alpha</th><th style={{textAlign:'right'}}>Consistency</th><th style={{textAlign:'right'}}>Velocity</th>
        <th style={{textAlign:'right'}}>Efficiency</th><th style={{textAlign:'right'}}>Entropy</th><th style={{textAlign:'right'}}>Score</th>
      </tr></thead><tbody>
        {loading? <tr><td colSpan={10} style={{padding:12,opacity:.7}}>Loading…</td></tr> :
          rows.map((r,i)=> (<tr key={r.addr}>
            <td>{i+1}</td>
            <td><code>{r.label}</code><br/><small style={{opacity:.7}}>{r.addr}</small></td>
            <td style={{textAlign:'right'}}>{fmt(r.vol24h,true)}</td>
            <td style={{textAlign:'right'}}>{fmt(r.pnl7d,true)}</td>
            <td style={{textAlign:'right'}}>{r.alpha.toFixed(2)}</td>
            <td style={{textAlign:'right'}}>{(r.consistency*100).toFixed(1)}%</td>
            <td style={{textAlign:'right'}}>{r.velocity.toFixed(2)}</td>
            <td style={{textAlign:'right'}}>{r.efficiency.toFixed(2)}</td>
            <td style={{textAlign:'right'}}>{r.entropy.toFixed(2)}</td>
            <td style={{textAlign:'right'}}><b>{r.score.toFixed(3)}</b></td>
          </tr>))}
      </tbody></table>
    </section>
  </main>);
}
