// src/components/ui/PrimusPanel.tsx
type Props = {
  title?: string;
  subtitle?: string;
  glow?: boolean;
  children: React.ReactNode;
};

export default function PrimusPanel({ title, subtitle, glow, children }: Props) {
  return (
    <section className={`primus-panel ${glow ? "primus-panel--glow" : ""}`}>
      {(title || subtitle) && (
        <header className="mb-3">
          {title && (
            <h2 className="pq-heading-lg mb-1 text-[var(--pq-text-main)]">
              {title}
            </h2>
          )}
          {subtitle && <p className="pq-muted">{subtitle}</p>}
        </header>
      )}
      <div>{children}</div>
    </section>
  );
}
