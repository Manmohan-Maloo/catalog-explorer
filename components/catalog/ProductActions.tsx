"use client";

import { useState } from "react";
import type { FavoriteItem } from "@/types";
import { useCart } from "@/hooks/useCart";
import { FavoriteButton } from "@/components/catalog/FavoriteButton";

interface ProductActionsProps {
  item: FavoriteItem;
  isOutOfStock: boolean;
}

export function ProductActions({ item, isOutOfStock }: ProductActionsProps) {
  const maxQty = item.stock ?? 99;
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  const decrement = () => setQty((q) => Math.max(1, q - 1));
  const increment = () => setQty((q) => Math.min(maxQty, q + 1));
  const handleChange = (v: number) => setQty(Math.max(1, Math.min(maxQty, v || 1)));

  const handleAddToCart = () => {
    if (!isOutOfStock) addItem(item, qty);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-foreground-subtle">Qty</span>
        <div className="flex h-10 items-center rounded-lg border border-border bg-background">
          <button
            type="button"
            onClick={decrement}
            disabled={isOutOfStock || qty <= 1}
            aria-label="Decrease quantity"
            className="flex size-10 shrink-0 items-center justify-center rounded-l-lg text-muted transition-colors hover:bg-surface-raised hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path strokeLinecap="round" d="M5 12h14" />
            </svg>
          </button>
          <input
            type="number"
            min={1}
            max={maxQty}
            value={qty}
            disabled={isOutOfStock}
            onChange={(e) => handleChange(Number(e.target.value))}
            className="w-12 bg-transparent text-center text-sm font-semibold text-foreground focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            aria-label="Quantity"
          />
          <button
            type="button"
            onClick={increment}
            disabled={isOutOfStock || qty >= maxQty}
            aria-label="Increase quantity"
            className="flex size-10 shrink-0 items-center justify-center rounded-r-lg text-muted transition-colors hover:bg-surface-raised hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
        {item.stock !== undefined && item.stock <= 10 && !isOutOfStock && (
          <span className="text-xs font-medium text-warning">Only {item.stock} left</span>
        )}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={[
            "flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            isOutOfStock
              ? "cursor-not-allowed bg-surface-raised text-muted"
              : "bg-primary text-primary-fg hover:opacity-90",
          ].join(" ")}
        >
          {isOutOfStock ? (
            <>
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 9l-6 6M9 9l6 6" />
              </svg>
              Out of Stock
            </>
          ) : (
            <>
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              Add to Cart
            </>
          )}
        </button>

        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-border text-muted">
          <FavoriteButton item={item} iconOnly />
        </div>
      </div>
    </div>
  );
}
