// src/components/layout/GlobalNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GlobalNav() {
  const pathname = usePathname();

  const MAIN_LINKS = [
    { label: "Dashboards", href: "/dashboards" },
    { label: "Markets", href: "/markets" },
    { label: "Entities", href: "/entities" },
    { label: "Compare", href: "/compare" },
    { label: "Reports", href: "/reports" },
    { label: "API", href: "/settings/api-keys" },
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
          <div className="flex items-center gap-6">
            {MAIN_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-medium uppercase tracking-wider transition-colors ${
                    isActive
                      ? "text-[--primus-pink]"
                      : "text-[--primus-text-muted] hover:text-[--primus-text-main]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Secondary Actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/pricing"
              className="text-xs text-[--primus-text-soft] hover:text-[--primus-text-main] transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/settings"
              className="text-xs text-[--primus-text-soft] hover:text-[--primus-text-main] transition-colors"
            >
              Settings
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
