"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import type { Category, FilterState, SortOption } from "@/types";
import { SearchBar } from "@/components/ui/SearchBar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";

interface FilterBarProps {
  categories: Category[];
  currentFilters: FilterState;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default",     label: "Default" },
  { value: "price-asc",   label: "Price: Low → High" },
  { value: "price-desc",  label: "Price: High → Low" },
  { value: "rating-desc", label: "Top Rated" },
  { value: "title-asc",   label: "Name A–Z" },
];

// Only show the veg filter when browsing all categories or the groceries category
const FOOD_CATEGORIES = new Set(["groceries"]);

export function FilterBar({ categories, currentFilters }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [localSearch, setLocalSearch] = useState(currentFilters.search);
  // Store price in INR; URL param is also INR
  const [localMinPrice, setLocalMinPrice] = useState(
    currentFilters.minPrice > 0 ? String(currentFilters.minPrice) : ""
  );
  const [localMaxPrice, setLocalMaxPrice] = useState(
    currentFilters.maxPrice < 840000 ? String(currentFilters.maxPrice) : ""
  );

  // Sync local state when external filter state changes (e.g. "Clear all")
  useEffect(() => { setLocalSearch(currentFilters.search); }, [currentFilters.search]);
  useEffect(() => {
    setLocalMinPrice(currentFilters.minPrice > 0 ? String(currentFilters.minPrice) : "");
  }, [currentFilters.minPrice]);
  useEffect(() => {
    setLocalMaxPrice(currentFilters.maxPrice < 840000 ? String(currentFilters.maxPrice) : "");
  }, [currentFilters.maxPrice]);

  const searchDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const priceDebounce  = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    if (priceDebounce.current) clearTimeout(priceDebounce.current);
  }, []);

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      value ? params.set(key, value) : params.delete(key);
      params.delete("page");
      startTransition(() => router.push(`${pathname}?${params.toString()}`));
    },
    [pathname, router, searchParams]
  );

  const handleSearchChange = useCallback((value: string) => {
    setLocalSearch(value);
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    searchDebounce.current = setTimeout(() => updateParam("search", value), 400);
  }, [updateParam]);

  const handleSearchClear = useCallback(() => {
    setLocalSearch("");
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    updateParam("search", "");
  }, [updateParam]);

  const handlePriceChange = useCallback((key: "minPrice" | "maxPrice", raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (key === "minPrice") setLocalMinPrice(digits);
    else setLocalMaxPrice(digits);

    if (priceDebounce.current) clearTimeout(priceDebounce.current);
    priceDebounce.current = setTimeout(() => {
      updateParam(key, digits);
    }, 500);
  }, [updateParam]);

  const [sheetVisible, setSheetVisible] = useState(false);
  const [sheetOpen, setSheetOpen]       = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openSheet = () => {
    setSheetVisible(true);
    requestAnimationFrame(() => setSheetOpen(true));
  };

  const closeSheet = () => {
    setSheetOpen(false);
    closeTimerRef.current = setTimeout(() => setSheetVisible(false), 300);
  };

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (sheetOpen) document.body.style.overflow = "hidden";
    else           document.body.style.overflow = "";
    return ()    => { document.body.style.overflow = ""; };
  }, [sheetOpen]);

  const clearAll = () => startTransition(() => router.push(pathname));

  const hasFilters =
    !!currentFilters.category ||
    !!currentFilters.search ||
    currentFilters.minPrice > 0 ||
    currentFilters.maxPrice < 840000 ||
    currentFilters.minRating > 0 ||
    currentFilters.sortBy !== "default" ||
    currentFilters.vegOnly;

  const activeFilterCount = [
    !!currentFilters.category,
    currentFilters.minRating > 0,
    currentFilters.sortBy !== "default",
    currentFilters.vegOnly,
    currentFilters.minPrice > 0 || currentFilters.maxPrice < 840000,
  ].filter(Boolean).length;

  const showVegFilter =
    !currentFilters.category || FOOD_CATEGORIES.has(currentFilters.category);

  const filterSelects = (
    <>
      <Select
        value={currentFilters.category || ""}
        onValueChange={(val) => updateParam("category", val === "_all" ? "" : val)}
      >
        <SelectTrigger className="w-full sm:w-48">
          <SelectValue placeholder="All categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="_all">All categories</SelectItem>
          {categories.map((cat) => (
            <SelectItem key={cat.slug} value={cat.slug}>
              {cat.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={currentFilters.sortBy}
        onValueChange={(val) => updateParam("sortBy", val)}
      >
        <SelectTrigger className="w-full sm:w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={String(currentFilters.minRating)}
        onValueChange={(val) => updateParam("minRating", val === "0" ? "" : val)}
      >
        <SelectTrigger className="w-full sm:w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0">Any rating</SelectItem>
          <SelectItem value="4">4★ and up</SelectItem>
          <SelectItem value="4.5">4.5★ and up</SelectItem>
        </SelectContent>
      </Select>
    </>
  );

  return (
    <>
      <div className={isPending ? "opacity-60 pointer-events-none" : ""}>

        <div className="flex gap-3 sm:hidden">
          <SearchBar
            placeholder="Search products…"
            value={localSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            onClear={handleSearchClear}
            className="flex-1"
          />
          <button
            type="button"
            onClick={openSheet}
            aria-label="Open filters"
            className={[
              "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              activeFilterCount > 0
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-foreground-subtle hover:bg-surface-raised",
            ].join(" ")}
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 12h10M11 20h2" />
            </svg>
            {activeFilterCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-fg">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <SearchBar
            placeholder="Search products…"
            value={localSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            onClear={handleSearchClear}
            className="min-w-48 flex-1"
          />
          {filterSelects}

          <div className="flex items-center gap-1.5">
            <div className="relative">
              <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted">₹</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Min"
                value={localMinPrice}
                onChange={(e) => handlePriceChange("minPrice", e.target.value)}
                aria-label="Minimum price in rupees"
                className="h-9 w-20 rounded-lg border border-border bg-background pl-6 pr-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <span className="text-xs text-muted">–</span>
            <div className="relative">
              <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted">₹</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Max"
                value={localMaxPrice}
                onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
                aria-label="Maximum price in rupees"
                className="h-9 w-24 rounded-lg border border-border bg-background pl-6 pr-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {showVegFilter && (
            <button
              type="button"
              onClick={() => updateParam("vegOnly", currentFilters.vegOnly ? "" : "true")}
              aria-pressed={currentFilters.vegOnly}
              className={[
                "flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                currentFilters.vegOnly
                  ? "border-success bg-success/10 text-success"
                  : "border-border text-foreground-subtle hover:bg-surface-raised",
              ].join(" ")}
            >
              <span>🌿</span>
              Veg only
            </button>
          )}

          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="h-9 rounded-lg border border-border px-3 text-sm text-muted hover:border-danger hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {sheetVisible && createPortal(
        <div className="fixed inset-0 z-50 sm:hidden" aria-modal="true" role="dialog" aria-label="Filters">
          <div
            className={sheetOpen ? "overlay-enter" : "overlay-leave"}
            style={{ position: "absolute", inset: 0, background: "var(--color-overlay)" }}
            onClick={closeSheet}
          />

          <div
            className={[
              "absolute bottom-0 left-0 right-0 rounded-t-lg border-t border-border bg-surface",
              sheetOpen ? "sheet-enter" : "sheet-leave",
            ].join(" ")}
          >
            <div className="flex justify-center pt-2 pb-0.5">
              <div className="h-1 w-10 rounded-full bg-border" />
            </div>

            <div className="flex items-center justify-between px-4 py-2.5">
              <h2 className="text-base font-semibold text-foreground">Filters</h2>
              <button
                type="button"
                onClick={closeSheet}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-muted hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-3 px-4 pb-3">
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted">Price range (₹)</p>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted">₹</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Min"
                      value={localMinPrice}
                      onChange={(e) => handlePriceChange("minPrice", e.target.value)}
                      aria-label="Minimum price"
                      className="h-9 w-full rounded-lg border border-border bg-background pl-6 pr-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <span className="text-xs text-muted">–</span>
                  <div className="relative flex-1">
                    <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted">₹</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Max"
                      value={localMaxPrice}
                      onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
                      aria-label="Maximum price"
                      className="h-9 w-full rounded-lg border border-border bg-background pl-6 pr-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>

              {showVegFilter && (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Veg only 🌿</p>
                    <p className="text-xs text-muted">Hide non-vegetarian products</p>
                  </div>
                  <ToggleSwitch
                    checked={currentFilters.vegOnly}
                    onChange={(v) => updateParam("vegOnly", v ? "true" : "")}
                    variant="success"
                  />
                </div>
              )}

              <div>
                <p className="mb-1.5 text-xs font-medium text-muted">Category</p>
                <Select
                  value={currentFilters.category || ""}
                  onValueChange={(val) => updateParam("category", val === "_all" ? "" : val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_all">All categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.slug} value={cat.slug}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-muted">Sort by</p>
                <Select
                  value={currentFilters.sortBy}
                  onValueChange={(val) => updateParam("sortBy", val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-muted">Rating</p>
                <Select
                  value={String(currentFilters.minRating)}
                  onValueChange={(val) => updateParam("minRating", val === "0" ? "" : val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Any rating</SelectItem>
                    <SelectItem value="4">4★ and up</SelectItem>
                    <SelectItem value="4.5">4.5★ and up</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-3 border-t border-border px-4 py-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => { clearAll(); closeSheet(); }}
                  className="flex-1 rounded-lg border border-border py-2.5 text-sm text-muted hover:border-danger hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={closeSheet}
                className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-fg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Apply
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
