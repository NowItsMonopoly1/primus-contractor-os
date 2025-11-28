// src/components/layout/NavBar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MAIN_LINKS = [
  { href: "/dashboards", label: "Dashboards" },
  { href: "/markets", label: "Markets" },
  { href: "/entities", label: "Entities" },
  { href: "/compare", label: "Compare" },
  { href: "/reports", label: "Reports" },
  { href: "/settings/api-keys", label: "API" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40">
      <div className="backdrop-blur-xl bg-[rgba(5,6,11,0.88)] border-b border-[rgba(255,47,125,0.35)]" style={{ WebkitBackdropFilter: "blur(20px)" }}>
        <div className="pq-main flex items-center justify-between gap-6 h-14">
          {/* Left: logo + tag */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full border border-[rgba(255,47,125,0.7)] flex items-center justify-center shadow-[0_0_22px_rgba(255,47,125,0.6)]">
              <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#ff2f7d] to-[#33d6ff]" />
            </div>
            <div className="leading-tight">
              <div className="pq-eyebrow">Primus Systems LLC</div>
              <div className="text-xs font-semibold tracking-[0.18em] text-[var(--pq-pink)]">
                PRIMUSQUANT™ TERMINAL
              </div>
            </div>
          </div>

          {/* Center: main nav */}
          <nav className="hidden md:flex items-center gap-5 text-[12px]">
            {MAIN_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-1 py-0.5 ${
                    active
                      ? "text-[var(--pq-pink)]"
                      : "text-[var(--pq-text-muted)] hover:text-[var(--pq-cyan)]"
                  } transition-colors`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gradient-to-r from-transparent via-[var(--pq-pink)] to-transparent rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: CTAs */}
          <div className="flex items-center gap-2">
            <Link
              href="/pro"
              className="pq-btn pq-btn-primary text-[11px] hidden sm:inline-flex"
            >
              Launch Pro
            </Link>
            <Link
              href="/research"
              className="pq-btn pq-btn-outline text-[11px]"
            >
              Free Research
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
