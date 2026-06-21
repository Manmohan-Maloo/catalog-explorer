"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFavorites } from "@/hooks/useFavorites";
import { useCart } from "@/hooks/useCart";
import { isNonVeg, getSalePrice, formatPrice, formatCategory } from "@/lib/utils";
import type { FavoriteItem } from "@/types";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { SearchBar } from "@/components/ui/SearchBar";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import { ProductCard } from "@/components/common/ProductCard";

type SortKey = "recent" | "price-asc" | "price-desc" | "rating";
type ViewMode = "grid" | "list";

function FavoritesHero({ count }: { count: number }) {
  return (
    <div className="relative mb-6 overflow-hidden rounded-2xl"
      style={{ background: "linear-gradient(120deg, #f2e4d4 0%, #faf3ec 50%, #eddfc8 100%)" }}>
      <div className="relative flex min-h-40 items-center px-6 py-8 sm:px-10">
        <div className="z-10 flex items-center gap-5">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/60 shadow-card backdrop-blur-sm">
            <svg className="size-8 text-danger" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Favorites ({count})</h1>
            <p className="mt-0.5 text-sm text-foreground-subtle sm:text-base">Products you&apos;ve saved for later.</p>
          </div>
        </div>
        <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-64 overflow-hidden sm:block">
          <div className="absolute right-6 top-2 size-32 rounded-full" style={{ background: "rgba(196,149,106,0.18)" }} />
          <div className="absolute right-28 top-6 size-20 rounded-full" style={{ background: "rgba(255,255,255,0.35)" }} />
          <div className="absolute right-2 top-16 size-16 rounded-full" style={{ background: "rgba(180,120,80,0.14)" }} />
          <div className="absolute right-20 bottom-2 size-24 rounded-full" style={{ background: "rgba(232,200,168,0.4)" }} />
          <div className="absolute right-44 bottom-4 size-10 rounded-full" style={{ background: "rgba(255,255,255,0.22)" }} />
        </div>
      </div>
    </div>
  );
}

function StatsBar({ count, onSale, total, avgRating, priceAlerts, onTogglePriceAlerts }: {
  count: number; onSale: number; total: number; avgRating: number;
  priceAlerts: boolean; onTogglePriceAlerts: (v: boolean) => void;
}) {
  const cards = [
    {
      icon: <svg className="size-4 text-danger sm:size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
      value: String(count), label: "Saved items",
    },
    {
      icon: <svg className="size-4 text-warning sm:size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>,
      value: String(onSale), label: "On sale",
    },
    {
      icon: <svg className="size-4 text-success sm:size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>,
      value: formatPrice(total), label: "Est. total",
    },
    {
      icon: <svg className="size-4 text-star sm:size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
      value: avgRating > 0 ? avgRating.toFixed(1) : "—", label: "Avg rating",
      extra: <ToggleSwitch checked={priceAlerts} onChange={onTogglePriceAlerts} />,
    },
  ];

  return (
    <div className="mb-5 -mx-3 overflow-x-auto px-3 scrollbar-hide sm:mx-0 sm:overflow-visible sm:px-0">
      <div className="flex w-max gap-3 pr-3 sm:grid sm:w-full sm:grid-cols-4 sm:pr-0">
        {cards.map(({ icon, value, label, extra }) => (
          <div key={label} className="flex w-36 shrink-0 items-center gap-2.5 rounded-xl border border-border bg-surface p-3 shadow-card sm:w-auto sm:gap-3 sm:p-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-raised sm:size-10">{icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-foreground sm:text-lg">{value}</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
            {extra && <div className="shrink-0">{extra}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryPills({ categories, active, onSelect }: {
  categories: { name: string; count: number }[];
  active: string;
  onSelect: (cat: string) => void;
}) {
  const allPills = [{ name: "all", count: -1 }, ...categories];
  const pillClass = (name: string) =>
    `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
      active === name ? "bg-foreground text-background" : "border border-border bg-surface text-foreground hover:bg-surface-raised"
    }`;
  const countClass = (name: string) =>
    `rounded-full px-1.5 py-0.5 text-xs leading-none ${
      active === name ? "bg-white/20 text-background" : "bg-surface-raised text-muted"
    }`;

  return (
    <div className="mb-5">
      <div className="-mx-3 overflow-x-auto px-3 pb-1 scrollbar-hide sm:hidden">
        <div className="flex w-max gap-2 pr-3">
          {allPills.map(({ name, count }) => (
            <button key={name} type="button" onClick={() => onSelect(name)} className={`shrink-0 ${pillClass(name)}`}>
              {name === "all" ? "All" : name}
              {count >= 0 && <span className={countClass(name)}>{count}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-2">
        {allPills.map(({ name, count }) => (
          <button key={name} type="button" onClick={() => onSelect(name)} className={`${pillClass(name)} duration-150`}>
            {name === "all" ? "All" : name}
            {count >= 0 && <span className={countClass(name)}>{count}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

interface FilterPanelProps {
  open: boolean; onClose: () => void;
  sort: SortKey; setSort: (v: SortKey) => void;
  view: ViewMode; setView: (v: ViewMode) => void;
  onSaleOnly: boolean; setOnSaleOnly: (v: boolean) => void;
  vegOnly: boolean; setVegOnly: (v: boolean) => void;
  minRating: number; setMinRating: (v: number) => void;
  onReset: () => void;
}

function FilterPanel({ open, onClose, sort, setSort, view, setView, onSaleOnly, setOnSaleOnly, vegOnly, setVegOnly, minRating, setMinRating, onReset }: FilterPanelProps) {
  const [visible, setVisible] = useState(false);
  const [animIn, setAnimIn] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (open) {
      setVisible(true);
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => setAnimIn(true));
    } else {
      setAnimIn(false);
      timerRef.current = setTimeout(() => { setVisible(false); document.body.style.overflow = ""; }, 280);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!visible) return null;

  const hasActive = onSaleOnly || vegOnly || minRating > 0;
  const SORT_LABELS: Record<SortKey, string> = {
    recent: "Recently added", "price-asc": "Price: Low → High",
    "price-desc": "Price: High → Low", rating: "Highest Rated",
  };

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Filter saved items">
      <div className={animIn ? "overlay-enter" : "overlay-leave"}
        style={{ position: "absolute", inset: 0, background: "var(--color-overlay)" }}
        onClick={onClose} />

      <div className={`absolute bottom-0 left-0 right-0 rounded-t-2xl border-t border-border bg-surface ${animIn ? "sheet-enter" : "sheet-leave"}`}>
        <div className="flex justify-center pb-1 pt-3">
          <div className="h-1 w-10 rounded-full bg-border" />
        </div>
        <div className="flex items-center justify-between px-5 py-3">
          <h2 className="text-base font-semibold text-foreground">Filter saved items</h2>
          <button type="button" onClick={onClose} aria-label="Close filters"
            className="rounded-lg p-1.5 text-muted hover:bg-surface-raised">
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 px-5 pb-4">
          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Sort by</p>
            <div className="grid grid-cols-2 gap-2">
              {(["recent", "price-asc", "price-desc", "rating"] as SortKey[]).map((key) => (
                <button key={key} type="button" onClick={() => setSort(key)}
                  className={`rounded-lg border py-2 text-sm font-medium transition-colors ${sort === key ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-surface-raised"}`}>
                  {SORT_LABELS[key]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-foreground">View</p>
            <div className="flex gap-2">
              {(["grid", "list"] as ViewMode[]).map((v) => (
                <button key={v} type="button" onClick={() => setView(v)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-2 text-sm font-medium capitalize transition-colors ${view === v ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-surface-raised"}`}>
                  {v === "grid"
                    ? <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                    : <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                  }
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Veg only 🌿</p>
              <p className="text-xs text-muted">Hide non-vegetarian products</p>
            </div>
            <ToggleSwitch checked={vegOnly} onChange={setVegOnly} variant="success" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">On sale only</p>
              <p className="text-xs text-muted">Show only discounted items</p>
            </div>
            <ToggleSwitch checked={onSaleOnly} onChange={setOnSaleOnly} />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Minimum rating</p>
            <div className="flex gap-2">
              {[{ label: "Any", value: 0 }, { label: "4★+", value: 4 }, { label: "4.5★+", value: 4.5 }].map(({ label, value }) => (
                <button key={value} type="button" onClick={() => setMinRating(value)}
                  className={`flex-1 rounded-lg border py-2 text-sm font-medium transition-colors duration-150 ${minRating === value ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-surface-raised"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 border-t border-border px-5 py-4">
          <button type="button" onClick={onReset} disabled={!hasActive}
            className="flex-1 rounded-lg border border-border py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-raised disabled:opacity-40">
            Reset
          </button>
          <button type="button" onClick={onClose}
            className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-fg transition-opacity hover:opacity-90">
            Apply
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function FavoriteListCard({ item, onRemove }: { item: FavoriteItem; onRemove: (id: number) => void }) {
  const { addItem } = useCart();
  const salePrice = getSalePrice(item.price, item.discountPercentage);
  const discountDisplay = item.discountPercentage >= 5 ? Math.round(item.discountPercentage) : 0;

  return (
    <article className="group flex overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-shadow duration-200 hover:shadow-card-hover">
      <div className="relative w-36 shrink-0 sm:w-48">
        <Image src={item.thumbnail} alt={item.title} fill className="object-cover" sizes="200px" />
        {discountDisplay > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-danger px-2 py-0.5 text-xs font-semibold text-danger-fg">
            -{discountDisplay}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Badge variant="primary" size="sm" className="capitalize mb-1">
              {formatCategory(item.category)}
            </Badge>
            <Link href={`/items/${item.id}`}>
              <h2 className="font-semibold leading-snug text-foreground transition-colors hover:text-primary line-clamp-1">
                {item.title}
              </h2>
            </Link>
          </div>
          <button type="button" onClick={() => onRemove(item.id)} aria-label="Remove from favorites"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-danger transition-colors hover:bg-surface-raised">
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
        <p className="line-clamp-1 text-xs text-muted">{item.description}</p>
        <StarRating rating={item.rating} />
        <div className="mt-auto flex items-center justify-between pt-1">
          <div>
            <span className="text-base font-bold text-foreground">{formatPrice(salePrice)}</span>
            {discountDisplay > 0 && (
              <span className="ml-1.5 text-xs text-muted line-through">{formatPrice(item.price)}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => addItem(item)}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-fg transition-opacity hover:opacity-90">
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              Add to Cart
            </button>
            <Link href={`/items/${item.id}`}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface-raised">
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

const PAGE_SIZE = 8;

export function FavoritesGrid() {
  const { favorites, count, remove } = useFavorites();
  const [mounted, setMounted] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<SortKey>("recent");
  const [view, setView] = useState<ViewMode>("grid");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [filterOpen, setFilterOpen] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [priceAlerts, setPriceAlerts] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Restore persisted price alerts preference
    try {
      if (localStorage.getItem("price-alerts") === "true") setPriceAlerts(true);
    } catch {}
  }, []);

  const handleTogglePriceAlerts = (v: boolean) => {
    setPriceAlerts(v);
    try { localStorage.setItem("price-alerts", String(v)); } catch {}
  };

  const stats = useMemo(() => {
    if (!mounted) return { onSale: 0, total: 0, avgRating: 0 };
    const onSale = favorites.filter((f) => f.discountPercentage > 0).length;
    const total = favorites.reduce((sum, f) => sum + getSalePrice(f.price, f.discountPercentage), 0);
    const avgRating = favorites.length > 0
      ? favorites.reduce((sum, f) => sum + f.rating, 0) / favorites.length
      : 0;
    return { onSale, total, avgRating };
  }, [favorites, mounted]);

  const categories = useMemo(() => {
    if (!mounted) return [];
    const counts: Record<string, number> = {};
    for (const f of favorites) {
      const cat = formatCategory(f.category);
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([name, cnt]) => ({ name, count: cnt }));
  }, [favorites, mounted]);

  const filtered = useMemo(() => {
    if (!mounted) return [];
    let items = [...favorites];
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter((f) => f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q));
    }
    if (category !== "all") {
      items = items.filter((f) => formatCategory(f.category) === category);
    }
    if (vegOnly) items = items.filter((f) => !isNonVeg(f.title, f.description));
    if (onSaleOnly) items = items.filter((f) => f.discountPercentage > 0);
    if (minRating > 0) items = items.filter((f) => f.rating >= minRating);
    if (sort === "price-asc") items.sort((a, b) => getSalePrice(a.price, a.discountPercentage) - getSalePrice(b.price, b.discountPercentage));
    else if (sort === "price-desc") items.sort((a, b) => getSalePrice(b.price, b.discountPercentage) - getSalePrice(a.price, a.discountPercentage));
    else if (sort === "rating") items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [favorites, search, category, sort, vegOnly, onSaleOnly, minRating, mounted]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;
  const activeFilterCount = [vegOnly, onSaleOnly, minRating > 0, category !== "all"].filter(Boolean).length;

  const resetFilters = () => { setVegOnly(false); setOnSaleOnly(false); setMinRating(0); };

  if (!mounted) {
    return (
      <div className="mt-16 flex flex-col items-center gap-3 text-center">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted">Loading your saved items…</p>
      </div>
    );
  }

  if (count === 0) {
    return (
      <>
        <FavoritesHero count={0} />
        <div className="mt-20 flex flex-col items-center gap-4 text-center">
          <svg className="size-16 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h2 className="text-xl font-semibold text-foreground">No saved items yet</h2>
          <p className="max-w-sm text-foreground-subtle">Hit the heart icon on any product to save it here for quick access.</p>
          <Link href="/"><Button variant="primary">Browse the catalog</Button></Link>
        </div>
      </>
    );
  }

  return (
    <div>
      <FavoritesHero count={count} />

      <div className="mb-5 flex gap-3 sm:hidden">
        <SearchBar
          placeholder="Search your saved items..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setVisibleCount(PAGE_SIZE); }}
          onClear={() => { setSearch(""); setVisibleCount(PAGE_SIZE); }}
          className="flex-1"
        />
        <button type="button" onClick={() => setFilterOpen(true)} aria-label="Open filters"
          className={[
            "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            activeFilterCount > 0 ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground-subtle hover:bg-surface-raised",
          ].join(" ")}>
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 12h10M11 20h2" />
          </svg>
          {activeFilterCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-fg">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="mb-5 hidden sm:flex sm:flex-wrap sm:items-center sm:gap-3">
        <SearchBar
          placeholder="Search your saved items..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setVisibleCount(PAGE_SIZE); }}
          onClear={() => { setSearch(""); setVisibleCount(PAGE_SIZE); }}
          className="min-w-52 flex-1"
        />
        <div className="w-52">
          <Select value={sort} onValueChange={(v) => { setSort(v as SortKey); setVisibleCount(PAGE_SIZE); }}>
            <SelectTrigger><SelectValue placeholder="Sort by" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Recently added</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <button type="button" onClick={() => { setVegOnly((v) => !v); setVisibleCount(PAGE_SIZE); }}
          aria-pressed={vegOnly}
          className={[
            "flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            vegOnly ? "border-success bg-success/10 text-success" : "border-border text-foreground-subtle hover:bg-surface-raised",
          ].join(" ")}>
          <span>🌿</span> Veg only
        </button>

        <button type="button" onClick={() => { setOnSaleOnly((v) => !v); setVisibleCount(PAGE_SIZE); }}
          aria-pressed={onSaleOnly}
          className={[
            "flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            onSaleOnly ? "border-warning bg-warning/10 text-warning" : "border-border text-foreground-subtle hover:bg-surface-raised",
          ].join(" ")}>
          <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          On sale
        </button>

        <Select value={String(minRating)} onValueChange={(v) => { setMinRating(Number(v)); setVisibleCount(PAGE_SIZE); }}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any rating</SelectItem>
            <SelectItem value="4">4★ and up</SelectItem>
            <SelectItem value="4.5">4.5★ and up</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-1">
          {(["grid", "list"] as ViewMode[]).map((v) => (
            <button key={v} type="button" aria-label={`${v} view`} onClick={() => setView(v)}
              className={[
                "flex size-9 items-center justify-center rounded-lg border transition-colors",
                view === v ? "border-primary bg-primary/10 text-primary" : "border-border text-muted hover:bg-surface-raised",
              ].join(" ")}>
              {v === "grid"
                ? <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                : <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
              }
            </button>
          ))}
        </div>

        {(activeFilterCount > 0 || search.trim()) && (
          <button type="button" onClick={() => { resetFilters(); setSearch(""); setCategory("all"); setVisibleCount(PAGE_SIZE); }}
            className="h-9 rounded-lg border border-border px-3 text-sm text-muted transition-colors hover:border-danger hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Clear filters
          </button>
        )}
      </div>

      <StatsBar count={count} onSale={stats.onSale} total={stats.total} avgRating={stats.avgRating}
        priceAlerts={priceAlerts} onTogglePriceAlerts={handleTogglePriceAlerts} />

      <CategoryPills categories={categories} active={category}
        onSelect={(cat) => { setCategory(cat); setVisibleCount(PAGE_SIZE); }} />

      {(vegOnly || onSaleOnly || minRating > 0) && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {vegOnly && (
            <span className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
              🌿 Veg only
              <button type="button" onClick={() => setVegOnly(false)} aria-label="Remove veg filter">
                <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </span>
          )}
          {onSaleOnly && (
            <span className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              On sale
              <button type="button" onClick={() => setOnSaleOnly(false)} aria-label="Remove on-sale filter">
                <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </span>
          )}
          {minRating > 0 && (
            <span className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {minRating}★ and up
              <button type="button" onClick={() => setMinRating(0)} aria-label="Remove rating filter">
                <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </span>
          )}
          <button type="button" onClick={resetFilters} className="text-xs text-muted underline-offset-2 hover:text-foreground hover:underline">
            Clear all
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-foreground-subtle">No items match your filters.</p>
          <button type="button" onClick={() => { setSearch(""); setCategory("all"); resetFilters(); }}
            className="text-sm text-primary underline-offset-2 hover:underline">
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          <div className={view === "grid"
            ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            : "flex flex-col gap-4"}>
            {visible.map((item) =>
              view === "grid"
                ? <ProductCard key={item.id} item={item} onRemove={remove} />
                : <FavoriteListCard key={item.id} item={item} onRemove={remove} />
            )}
          </div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button type="button" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-raised">
                Load more
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}
        </>
      )}

      <FilterPanel open={filterOpen} onClose={() => setFilterOpen(false)}
        sort={sort} setSort={(v) => { setSort(v); setVisibleCount(PAGE_SIZE); }}
        view={view} setView={setView}
        vegOnly={vegOnly} setVegOnly={(v) => { setVegOnly(v); setVisibleCount(PAGE_SIZE); }}
        onSaleOnly={onSaleOnly} setOnSaleOnly={(v) => { setOnSaleOnly(v); setVisibleCount(PAGE_SIZE); }}
        minRating={minRating} setMinRating={(v) => { setMinRating(v); setVisibleCount(PAGE_SIZE); }}
        onReset={() => { resetFilters(); setVisibleCount(PAGE_SIZE); }}
      />
    </div>
  );
}
