type Props = { params: Promise<{ id: string }> };

export default async function WalletDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="grid">
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Wallet Detail</h2>
        <p style={{ opacity: .8 }}>ID: <code>{id}</code></p>
        <p>This route is scaffolded. Hook it up to real data later.</p>
      </section>
    </main>
  );
}
