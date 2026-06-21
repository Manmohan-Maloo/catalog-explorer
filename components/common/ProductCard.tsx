"use client";

import Image from "next/image";
import Link from "next/link";
import type { FavoriteItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { FavoriteButton } from "@/components/catalog/FavoriteButton";
import { useCart } from "@/hooks/useCart";
import { getSalePrice, formatPrice, formatCategory } from "@/lib/utils";

interface ProductCardProps {
  item: FavoriteItem;
  onRemove?: (id: number) => void;
}

export function ProductCard({ item, onRemove }: ProductCardProps) {
  const { addItem } = useCart();
  const salePrice = getSalePrice(item.price, item.discountPercentage);

  return (
    <article className="group relative flex flex-col rounded-lg border border-border bg-surface shadow-card transition-shadow duration-200 hover:shadow-card-hover">
      <Link
        href={`/items/${item.id}`}
        className="absolute inset-0 z-10 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-label={item.title}
      />

      <div className="relative aspect-4/3 overflow-hidden rounded-t-lg bg-surface-raised">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
        />
        {item.discountPercentage >= 5 && (
          <span className="absolute left-3 top-3 rounded-full bg-danger px-2 py-0.5 text-xs font-semibold text-danger-fg">
            -{item.discountPercentage.toFixed(0)}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <Badge variant="primary" size="sm" className="self-start capitalize">
          {formatCategory(item.category)}
        </Badge>

        <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">
          {item.title}
        </h2>

        <p className="line-clamp-2 text-xs text-muted">{item.description}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            <span className="text-base font-bold text-foreground">{formatPrice(salePrice)}</span>
            {item.discountPercentage > 0 && (
              <span className="ml-1.5 text-xs text-muted line-through">{formatPrice(item.price)}</span>
            )}
          </div>
          <StarRating rating={item.rating} />
        </div>

        <div className="relative z-20 flex items-center gap-2 pt-1">
          {item.availabilityStatus === "Out of Stock" ? (
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-surface-raised py-2 text-xs font-semibold text-muted">
              Out of Stock
            </span>
          ) : (
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem(item); }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-semibold text-primary-fg transition-opacity hover:opacity-90"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              Add to Cart
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(item.id); }}
              aria-label="Remove from favorites"
              className="flex size-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-danger hover:text-danger"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="3 6 5 6 21 6" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {!onRemove && (
        <div className="absolute right-3 top-3 z-20">
          <FavoriteButton item={item} iconOnly />
        </div>
      )}
    </article>
  );
}
