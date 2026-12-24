"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/chat", label: "chat" },
  { href: "/documents", label: "documents" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-line shrink-0">
      <div className="max-w-full mx-auto px-6 py-4 flex items-baseline justify-between font-mono-custom text-xs">
        <span className="text-ink uppercase font-bold">rag</span>
        <nav className="flex gap-5 uppercase font-bold">
          {links.map(({ href, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`py-2 -my-2 ${
                  active ? "text-grounded" : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
