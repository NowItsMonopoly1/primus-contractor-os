// app/wallets/[entity]/page.tsx

import { getEntityProfile } from "@/src/lib/entities/getEntity";
import { getEntityFlows } from "@/src/lib/entities/getEntityFlows";
import { buildFingerprint } from "@/src/lib/entities/fingerprint";
import { computeSmartMoneyScore } from "@/src/lib/entities/score";
import { getEntityTimeline } from "@/src/lib/entities/getEntityTimeline";
import EntityHeader from "@/src/components/pro/wallets/EntityHeader";
import EntityBehaviorFingerprint from "@/src/components/pro/wallets/EntityBehaviorFingerprint";
import EntityTimeline from "@/src/components/pro/wallets/EntityTimeline";
import TopBarPro from "@/src/components/pro/TopBarPro";

export const dynamic = "force-dynamic";

type EntityPageProps = {
  params: Promise<{ entity: string }>;
};

export default async function EntityPage({ params }: EntityPageProps) {
  const { entity } = await params;
  const profile = getEntityProfile(entity);

  if (!profile) {
    return (
      <main className="min-h-screen bg-[#0D1117] text-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-900/20 border border-red-600 rounded-lg p-6 text-center">
            <h1 className="text-2xl font-bold text-red-400 mb-2">Entity Not Found</h1>
            <p className="text-sm text-zinc-400">
              The entity <span className="font-mono text-white">{entity}</span> is not in our database.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const flows = await getEntityFlows(profile.mainWallet);
  const fp = buildFingerprint(flows);
  const score = computeSmartMoneyScore(fp);
  const timeline = await getEntityTimeline(profile.id, flows);

  return (
    <>
      <TopBarPro
        onConnectWallet={() => {}}
        isConnected={false}
      />

      <main className="min-h-screen bg-[#0D1117] text-white px-6 md:px-10 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <EntityHeader profile={profile} score={score} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Behavior Fingerprint */}
            <div className="lg:col-span-1">
              <EntityBehaviorFingerprint fp={fp} />
            </div>

            {/* Right: Activity Timeline */}
            <div className="lg:col-span-2">
              <EntityTimeline events={timeline} />
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard
              label="Total Volume (24h)"
              value={`$${formatLargeNumber(flows.reduce((sum, f) => sum + f.sizeUsd, 0))}`}
              change={null}
            />
            <StatCard
              label="Buy Volume"
              value={`$${formatLargeNumber(
                flows.filter((f) => f.direction === "in").reduce((sum, f) => sum + f.sizeUsd, 0)
              )}`}
              change={null}
            />
            <StatCard
              label="Sell Volume"
              value={`$${formatLargeNumber(
                flows.filter((f) => f.direction === "out").reduce((sum, f) => sum + f.sizeUsd, 0)
              )}`}
              change={null}
            />
            <StatCard
              label="Total Transactions"
              value={flows.length.toString()}
              change={null}
            />
          </div>
        </div>
      </main>
    </>
  );
}

function StatCard({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: number | null;
}) {
  return (
    <div className="bg-black border border-zinc-800 rounded-lg p-4">
      <div className="text-[10px] text-zinc-500 uppercase tracking-wide mb-1">
        {label}
      </div>
      <div className="text-xl font-bold text-zinc-100 font-mono">{value}</div>
      {change !== null && (
        <div
          className={`text-xs font-mono mt-1 ${
            change > 0 ? "text-[--cyan]" : "text-[--negative]"
          }`}
        >
          {change > 0 ? "+" : ""}
          {change.toFixed(1)}%
        </div>
      )}
    </div>
  );
}

function formatLargeNumber(value: number): string {
  if (value >= 1_000_000_000) return (value / 1_000_000_000).toFixed(2) + "B";
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(2) + "M";
  if (value >= 1_000) return (value / 1_000).toFixed(1) + "K";
  return value.toFixed(0);
}
