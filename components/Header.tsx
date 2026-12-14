"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "村の入口" },
  { href: "/board", label: "村の集会所" },
  { href: "/room", label: "読書の部屋" },
  { href: "/garden", label: "感謝の庭" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-[5] bg-wine text-wine-ink">
      <div className="wrap flex flex-wrap items-center gap-3 py-2">
        <Link href="/" className="me-auto font-antique text-[22px] text-wine-ink no-underline">
          BOOK QUEST
        </Link>
        <nav className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => {
            const on = path === t.href;
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-11 items-center whitespace-nowrap rounded-[10px] px-3 py-2.5 text-[15px] no-underline ${
                  on ? "bg-gold font-bold text-dark" : "text-wine-ink"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
