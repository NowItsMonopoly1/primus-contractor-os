// src/components/layout/PageShell.tsx
import GlobalNav from "./GlobalNav";

type Props = {
  children: React.ReactNode;
  showSecondaryGrid?: boolean;
};

export default function PageShell({ children, showSecondaryGrid = true }: Props) {
  return (
    <div className="min-h-screen primus-bg text-[13px] text-primus-muted">
      <GlobalNav />
      <div className="relative">
        {showSecondaryGrid && (
          <div className="pointer-events-none fixed inset-0 opacity-[0.18] mix-blend-screen primus-grid-bg" />
        )}
        <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
