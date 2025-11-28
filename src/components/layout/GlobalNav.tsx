// src/components/layout/GlobalNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GlobalNav() {
  const pathname = usePathname();

  const navLinks = [
    { label: "Overview", href: "/" },
    { label: "Entities", href: "/entities" },
    { label: "Markets", href: "/markets" },
    { label: "Compare", href: "/compare" },
    { label: "Dashboards", href: "/dashboards" },
    { label: "Analytics", href: "/analytics" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[--primus-bg]/80 border-b border-[--primus-border-subtle]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            href="/"
            className="text-[--primus-pink] font-bold text-base tracking-widest uppercase"
            style={{ fontFamily: "Neue Machina, sans-serif" }}
          >
            <span className="inline-block primus-glow">PrimusQuant</span>
          </Link>

          {/* Main Nav */}
          <div className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                    isActive
                      ? "text-[--primus-pink]"
                      : "text-[--primus-text-soft] hover:text-[--primus-text-main]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/research"
              className="text-xs text-[--primus-text-soft] hover:text-[--primus-text-main] transition-colors"
            >
              Research
            </Link>
            <Link
              href="/pro"
              className="px-4 py-1.5 bg-[--primus-pink] text-white text-xs font-semibold uppercase tracking-wide rounded hover:shadow-[0_0_20px_rgba(255,47,125,0.5)] transition-shadow"
            >
              Go Pro
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
