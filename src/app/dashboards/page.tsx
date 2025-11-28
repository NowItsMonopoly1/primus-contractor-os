// src/app/dashboards/page.tsx
import PageShell from "@/src/components/layout/PageShell";
import DashboardBuilder from "@/src/components/dashboards/DashboardBuilder";

export const metadata = {
  title: "Custom Dashboards | PrimusQuant",
};

export default function DashboardsPage() {
  return (
    <PageShell>
      <section className="space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-[--primus-text-main] uppercase tracking-wide">
            Custom Dashboards
          </h1>
          <p className="text-sm text-[--primus-text-muted] max-w-2xl">
            Build your own PrimusQuant workspaces: price, funding, whales, AI regimes
            and more, all in one screen.
          </p>
        </header>

        <DashboardBuilder />
      </section>
    </PageShell>
  );
}
