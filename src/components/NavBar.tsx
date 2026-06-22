"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGameStore } from "@/store/gameStore";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Меню" },
  { href: "/club", label: "Клуб" },
  { href: "/training", label: "Тренировки" },
  { href: "/trade", label: "Трейды" },
  { href: "/achievements", label: "Ачивки" },
];

export function NavBar() {
  const pathname = usePathname();
  const user = useGameStore((s) => s.user);

  if (!user || pathname === "/auth" || pathname === "/") return null;

  return (
    <nav className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/dashboard" className="font-bold text-accent text-lg">
          NBA: SECRET MANAGER
        </Link>
        <div className="hidden md:flex gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                pathname.startsWith(item.href)
                  ? "bg-accent/20 text-accent"
                  : "text-muted hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="font-mono text-sm text-accent">${user.balance}</div>
      </div>
    </nav>
  );
}
