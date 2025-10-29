export default function StatusPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      color: '#14F195',
      fontFamily: 'Rajdhani, sans-serif',
      padding: '24px',
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '24px' }}>
        ✅ Primus Insights Status
      </h1>

      <div style={{
        background: '#1A1F2E',
        padding: '32px',
        borderRadius: '8px',
        border: '2px solid #9945FF',
        maxWidth: '600px',
        width: '100%',
      }}>
        <div style={{ marginBottom: '16px' }}>
          <strong>Build:</strong> Working
        </div>
        <div style={{ marginBottom: '16px' }}>
          <strong>Commit:</strong> 85c70dd
        </div>
        <div style={{ marginBottom: '16px' }}>
          <strong>Features:</strong>
          <ul style={{ marginTop: '8px' }}>
            <li>✅ Solana purple-green redesign</li>
            <li>✅ Trading indicators (4 total)</li>
            <li>✅ Framer Motion animations</li>
            <li>✅ Live SOL ticker</li>
            <li>✅ Gradient hero section</li>
          </ul>
        </div>
        <div>
          <strong>Pages:</strong>
          <ul style={{ marginTop: '8px' }}>
            <li><a href="/" style={{ color: '#14F195' }}>Home (/) - redirects to /analytics</a></li>
            <li><a href="/analytics" style={{ color: '#14F195' }}>Analytics (/analytics)</a></li>
            <li><a href="/wallets" style={{ color: '#14F195' }}>Wallets (/wallets)</a></li>
            <li><a href="/pricing" style={{ color: '#14F195' }}>Pricing (/pricing)</a></li>
          </ul>
        </div>
      </div>

      <p style={{ marginTop: '32px', opacity: 0.7 }}>
        If you're seeing this page, the deployment is working correctly.
      </p>

      <p style={{ marginTop: '16px', opacity: 0.7 }}>
        Build time: {new Date().toISOString()}
      </p>
    </div>
  );
}
