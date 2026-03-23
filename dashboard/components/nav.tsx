"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview" },
  { href: "/queue", label: "Queue" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/engagement", label: "Engagement" },
];

export function Nav({ pendingCount }: { pendingCount: number }) {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-48 bg-sidebar border-r border-sidebar-border flex flex-col py-6 px-3 z-50">
      <Link href="/" className="px-3 mb-6">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          Venture Studio
        </span>
      </Link>
      <div className="flex flex-col gap-1">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
              }`}
            >
              <span className="flex items-center justify-between">
                {link.label}
                {link.href === "/queue" && pendingCount > 0 && (
                  <span className="text-xs bg-warning/20 text-warning px-1.5 py-0.5 rounded-full font-mono">
                    {pendingCount}
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-auto px-3 text-xs text-muted-foreground">
        $100 budget
      </div>
    </nav>
  );
}
