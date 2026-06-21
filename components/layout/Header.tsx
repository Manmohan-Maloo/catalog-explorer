"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/hooks/useFavorites";
import { useCart } from "@/hooks/useCart";
import { useEffect, useState } from "react";

function GridIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { count: favCount } = useFavorites();
  const { itemCount: cartCount } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const NAV = [
    { href: "/",          label: "Catalog",   Icon: GridIcon,  badge: 0 },
    { href: "/favorites", label: "Favorites", Icon: HeartIcon, badge: mounted ? favCount : 0 },
    { href: "/cart",      label: "Cart",      Icon: CartIcon,  badge: mounted ? cartCount : 0 },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="flex h-14 w-full items-center justify-between px-3 sm:px-5 xl:px-8 2xl:px-12">
        <Link href="/" className="font-bold text-foreground hover:text-primary transition-colors">
          Catalog Explorer
        </Link>

        <nav className="flex items-center gap-1" aria-label="Primary navigation">
          {NAV.map(({ href, label, Icon, badge }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            const showBadge = badge > 0;

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-foreground-subtle hover:bg-surface-raised hover:text-foreground",
                ].join(" ")}
              >
                <span className="relative sm:hidden">
                  <Icon />
                  {showBadge && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-fg">
                      {badge > 99 ? "99+" : badge}
                    </span>
                  )}
                </span>

                <span className="hidden sm:inline">{label}</span>
                {showBadge && (
                  <span className="hidden size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold tabular-nums text-primary-fg sm:flex">
                    {badge > 99 ? "99+" : badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
