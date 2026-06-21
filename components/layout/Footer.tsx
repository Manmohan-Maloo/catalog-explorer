import Link from "next/link";

const SHOP_LINKS = [
  { label: "All Products", href: "/" },
  { label: "Top Rated",    href: "/?sortBy=rating-desc" },
  { label: "On Sale",      href: "/?sortBy=price-asc" },
  { label: "Favorites",    href: "/favorites" },
  { label: "Cart",         href: "/cart" },
];

const SUPPORT_LINKS = [
  { label: "About",         href: "/about" },
  { label: "Privacy Policy",href: "/privacy" },
  { label: "Terms of Use",  href: "/terms" },
  { label: "Contact Us",    href: "/contact" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-none px-3 py-10 sm:px-5 xl:px-8 2xl:px-12">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">

          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5 text-lg font-bold text-foreground transition-colors hover:text-primary">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-fg">
                CE
              </span>
              Catalog Explorer
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-foreground-subtle">
              Browse, filter, and save your favourite products — all in one place.
            </p>

            <div className="mt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-muted">
                <svg className="size-4 shrink-0 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Safe &amp; Secure Shopping
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <svg className="size-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Save favourites across sessions
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <svg className="size-4 shrink-0 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                </svg>
                Cart synced to your device
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">Shop</h3>
            <ul className="flex flex-col gap-2.5">
              {SHOP_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-foreground-subtle transition-colors hover:text-primary">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">Support</h3>
            <ul className="flex flex-col gap-2.5">
              {SUPPORT_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-foreground-subtle transition-colors hover:text-primary">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-8 border-t border-border" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted">
            © 2026 Catalog Explorer. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <svg className="size-3.5 text-danger" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Crafted in India · Real data via DummyJSON
            </span>
            <span className="h-3 w-px bg-border" />
            <Link href="/favorites" className="transition-colors hover:text-primary">
              View Favorites
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
