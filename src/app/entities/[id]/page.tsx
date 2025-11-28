// src/app/entities/[id]/page.tsx
import { notFound } from "next/navigation";
import PageShell from "@/src/components/layout/PageShell";
import EntityTabs from "@/src/components/entities/EntityTabs";
import EntityCharts from "@/src/components/entities/EntityCharts";
import { getEntityProfile } from "@/src/lib/entities/getEntity";
import { buildFingerprint } from "@/src/lib/entities/fingerprint";
import { computeSmartMoneyScore, getScoreTier } from "@/src/lib/entities/score";
import { getEntityFlows } from "@/src/lib/entities/getEntityFlows";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const entity = getEntityProfile(id);
  if (!entity) return { title: "Entity Not Found" };
  return { title: `${entity.name} | PrimusQuant` };
}

export default async function EntityDetailPage({ params }: Props) {
  const { id } = await params;
  const entity = getEntityProfile(id);
  if (!entity) notFound();

  const flows = await getEntityFlows(id);
  const fingerprint = buildFingerprint(flows);
  const smartMoneyScore = computeSmartMoneyScore(fingerprint);
  const tier = getScoreTier(smartMoneyScore);

  return (
    <PageShell>
      <div className="space-y-6">
        {/* Entity Header */}
        <header className="primus-panel p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-[--primus-text-main] uppercase tracking-wide mb-2">
                {entity.name}
              </h1>
              <p className="text-sm text-[--primus-text-muted]">{entity.description}</p>
            </div>

            {/* Smart Money Score */}
            <div className="text-right">
              <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
                Smart Money Score
              </div>
              <div className="text-4xl font-bold text-[--primus-pink]">{smartMoneyScore}</div>
              <div className="text-xs text-[--primus-text-muted] mt-1">{tier.tier}</div>
            </div>
          </div>

          {/* Labels */}
          <div className="flex flex-wrap gap-2 mb-4">
            {entity.labels.map((label) => (
              <span
                key={label}
                className="badge-soft text-[--primus-cyan] bg-[--primus-bg-soft] border-[--primus-cyan]"
              >
                {label}
              </span>
            ))}
          </div>

          {/* Wallet Info */}
          <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-[--primus-border-subtle]">
            <div>
              <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
                Main Wallet
              </div>
              <div className="text-sm font-mono text-[--primus-text-main]">{entity.mainWallet}</div>
            </div>
            <div>
              <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider mb-1">
                Linked Wallets
              </div>
              <div className="text-sm text-[--primus-text-muted]">
                {entity.linkedWallets.length > 0 ? entity.linkedWallets.length : "None"}
              </div>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <EntityTabs entityId={id} />

        {/* Overview Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Behavior Fingerprint */}
          <div className="primus-panel p-5">
            <h3 className="text-sm font-bold text-[--primus-text-main] uppercase tracking-wide mb-4">
              Behavioral Fingerprint
            </h3>
            <div className="space-y-3">
              <MetricRow label="Accumulation Bias" value={fingerprint.accumulationBias} isRatio />
              <MetricRow label="Dip Buyer Score" value={fingerprint.dipBuyerScore} />
              <MetricRow label="Chase Score" value={fingerprint.chaseScore} />
              <MetricRow label="Funding Sensitivity" value={fingerprint.fundingSensitivity} />
              <MetricRow label="Liquidity Preference" value={fingerprint.liquidityPreference} isText />
              <MetricRow label="Market Impact" value={fingerprint.marketImpact} isText />
              <MetricRow label="Position Signature" value={fingerprint.positionSizeSignature} isText />
              <MetricRow label="Activity Pattern" value={fingerprint.activityPattern} isText />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="primus-panel p-5">
            <h3 className="text-sm font-bold text-[--primus-text-main] uppercase tracking-wide mb-4">
              Recent Activity
            </h3>
            <div className="space-y-3 text-xs text-[--primus-text-muted]">
              <ActivityItem
                timestamp="2h ago"
                action="Accumulated 12.4M SOL"
                sentiment="positive"
              />
              <ActivityItem
                timestamp="6h ago"
                action="Reduced BTC exposure by 8%"
                sentiment="negative"
              />
              <ActivityItem
                timestamp="1d ago"
                action="New position in JUP"
                sentiment="neutral"
              />
              <ActivityItem
                timestamp="2d ago"
                action="Liquidated BONK holdings"
                sentiment="negative"
              />
            </div>
          </div>
{/* Entity Charts */}        <EntityCharts entityId={id} />
        </div>
      </div>
    </PageShell>
  );
}

function MetricRow({
  label,
  value,
  isRatio = false,
  isText = false,
}: {
  label: string;
  value: number | string;
  isRatio?: boolean;
  isText?: boolean;
}) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-[--primus-text-soft]">{label}</span>
      {isText ? (
        <span className="font-medium text-[--primus-text-main] uppercase">{value}</span>
      ) : isRatio ? (
        <span className={`font-bold ${(value as number) > 0 ? "text-[--primus-cyan]" : "text-[--primus-pink]"}`}>
          {(value as number) > 0 ? "+" : ""}
          {((value as number) * 100).toFixed(0)}%
        </span>
      ) : (
        <span className="font-bold text-[--primus-text-main]">{((value as number) * 100).toFixed(0)}%</span>
      )}
    </div>
  );
}

function ActivityItem({
  timestamp,
  action,
  sentiment,
}: {
  timestamp: string;
  action: string;
  sentiment: "positive" | "negative" | "neutral";
}) {
  const colorClass =
    sentiment === "positive"
      ? "text-[--primus-cyan]"
      : sentiment === "negative"
      ? "text-[--primus-pink]"
      : "text-[--primus-text-muted]";

  return (
    <div className="flex items-start gap-3 pb-3 border-b border-[--primus-border-subtle] last:border-0 last:pb-0">
      <div className="text-[10px] text-[--primus-text-soft] uppercase tracking-wider w-16 flex-shrink-0">
        {timestamp}
      </div>
      <div className={`flex-1 ${colorClass}`}>{action}</div>
    </div>
  );
}
