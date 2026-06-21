"use client";

import { useCart } from "@/hooks/useCart";
import type { FavoriteItem } from "@/types";

interface AddToCartButtonProps {
  item: FavoriteItem;
  quantity?: number;
  disabled?: boolean;
}

export function AddToCartButton({ item, quantity = 1, disabled = false }: AddToCartButtonProps) {
  const { addItem } = useCart();

  const isOutOfStock = disabled || item.availabilityStatus === "Out of Stock";

  return (
    <button
      type="button"
      onClick={() => !isOutOfStock && addItem(item, quantity)}
      disabled={isOutOfStock}
      aria-disabled={isOutOfStock}
      className={[
        "flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isOutOfStock
          ? "cursor-not-allowed bg-surface-raised text-muted opacity-60"
          : "bg-primary text-primary-fg hover:opacity-90",
      ].join(" ")}
    >
      {isOutOfStock ? (
        <>
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 9l-6 6M9 9l6 6" />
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
  );
}
