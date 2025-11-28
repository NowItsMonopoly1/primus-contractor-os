// src/app/entities/page.tsx
import Link from "next/link";
import PageShell from "@/src/components/layout/PageShell";
import SidebarEntities from "@/src/components/entities/SidebarEntities";
import { getAllEntities } from "@/src/lib/entities/getEntity";

export const metadata = {
  title: "Entities | PrimusQuant",
};

export default function EntitiesListPage() {
  const entities = getAllEntities();

  return (
    <PageShell>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <SidebarEntities />

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Header */}
          <header>
            <h1 className="text-2xl font-bold text-[--primus-text-main] uppercase tracking-wide mb-2">
              Entities
            </h1>
            <p className="text-sm text-[--primus-text-muted]">
              Track whale wallets, funds, and institutions with behavioral fingerprinting
            </p>
          </header>

          {/* Entity Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {entities.map((entity) => (
              <Link
                key={entity.id}
                href={`/entities/${entity.id}`}
                className="primus-panel p-5 hover:border-[--primus-pink] transition-all group"
              >
                {/* Entity Name */}
                <h3 className="text-lg font-bold text-[--primus-text-main] mb-2 group-hover:text-[--primus-pink] transition-colors">
                  {entity.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-[--primus-text-muted] mb-3 line-clamp-2">
                  {entity.description}
                </p>

                {/* Labels */}
                <div className="flex flex-wrap gap-1.5">
                  {entity.labels.map((label) => (
                    <span
                      key={label}
                      className="badge-soft text-[--primus-text-soft] bg-[--primus-bg-soft]"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Wallet Preview */}
                <div className="mt-3 pt-3 border-t border-[--primus-border-subtle]">
                  <p className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
                    Main Wallet
                  </p>
                  <p className="text-xs font-mono text-[--primus-text-muted]">
                    {entity.mainWallet.slice(0, 8)}...{entity.mainWallet.slice(-6)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
