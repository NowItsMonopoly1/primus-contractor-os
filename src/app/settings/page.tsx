import Link from 'next/link';

export const metadata = {
  title: 'Settings | Primus Insights',
};

const sections = [
  {
    id: 'profile',
    label: 'Profile',
    desc: 'Name, email, organization, and notification preferences.',
    href: '/settings',
  },
  {
    id: 'team',
    label: 'Team',
    desc: 'Invite team members and manage access controls.',
    href: '/settings/team',
  },
  {
    id: 'api',
    label: 'API Keys',
    desc: 'Programmatic access to Primus indicators and AI signals.',
    href: '/settings/api-keys',
  },
  {
    id: 'billing',
    label: 'Billing',
    desc: 'Subscription tier, invoices, and payment methods.',
    href: '/settings',
  },
  {
    id: 'layout',
    label: 'Layout & Theme',
    desc: 'Save terminal layouts and configure light/dark variations.',
    href: '/settings',
  },
];

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#0D1117] text-white px-6 md:px-10 py-8">
      {/* Top Bar Navigation */}
      <div className="mb-6 pb-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-[#FF3366]"
            style={{ fontFamily: 'Neue Machina, sans-serif' }}
          >
            PRIMUS INSIGHTS
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/pro" className="text-xs text-zinc-400 hover:text-white transition">
              Pro Terminal
            </Link>
            <Link href="/research" className="text-xs text-zinc-400 hover:text-white transition">
              Research
            </Link>
            <Link href="/reports" className="text-xs text-zinc-400 hover:text-white transition">
              Reports
            </Link>
          </div>
        </div>
      </div>

      <header className="mb-6">
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-xl">
          Configure your Primus environment: team access, wallets, APIs, and billing. Built for
          desks, not solo users only.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <nav className="md:col-span-1 space-y-1 border border-zinc-800 rounded-lg p-3 bg-zinc-950/70">
          {sections.map((s) => (
            <Link
              key={s.id}
              href={s.href}
              className="block w-full text-left text-xs px-3 py-2 rounded-md text-zinc-300 hover:text-white hover:bg-zinc-800/70 transition-colors"
            >
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="md:col-span-2 border border-zinc-800 rounded-lg p-4 bg-zinc-950/70">
          <h2 className="text-sm font-semibold text-zinc-100 mb-2">Overview</h2>
          <p className="text-xs text-zinc-400 mb-3">
            Primus Pro now includes team accounts, API keys, and institutional-grade access
            controls. Navigate using the sidebar to configure your environment.
          </p>

          {/* Preview of features */}
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-black border border-zinc-800 rounded-lg">
              <h3 className="text-xs font-semibold text-zinc-200 mb-2">Profile Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Name:</span>
                  <span className="text-zinc-200">Pro User</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Email:</span>
                  <span className="text-zinc-200">trader@primusinsights.com</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Plan:</span>
                  <span className="text-[#00D4FF] font-semibold">Pro ($99/mo)</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-black border border-zinc-800 rounded-lg">
              <h3 className="text-xs font-semibold text-zinc-200 mb-2">Quick Actions</h3>
              <div className="space-y-2">
                <Link
                  href="/settings/api-keys"
                  className="block w-full text-left text-xs px-3 py-2 rounded bg-[#FF3366]/10 text-[#FF3366] hover:bg-[#FF3366]/20 transition"
                >
                  Generate API Key
                </Link>
                <Link
                  href="/settings/team"
                  className="block w-full text-left text-xs px-3 py-2 rounded bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 transition"
                >
                  Manage Team Access
                </Link>
                <button className="w-full text-left text-xs px-3 py-2 rounded bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 transition">
                  Export Account Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
