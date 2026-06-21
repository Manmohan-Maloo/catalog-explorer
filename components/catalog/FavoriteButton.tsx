"use client";

import { useEffect, useState } from "react";
import type { FavoriteItem } from "@/types";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  item: FavoriteItem;
  iconOnly?: boolean;
}

export function FavoriteButton({ item, iconOnly = false }: FavoriteButtonProps) {
  const { isFavorite, toggle } = useFavorites();
  // Zustand persist reads localStorage only on the client. Guard with
  // a mounted flag so SSR and the first client render agree on "false".
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const saved = mounted && isFavorite(item.id);

  return (
    <button
      type="button"
      onClick={() => toggle(item)}
      aria-label={saved ? "Remove from favourites" : "Add to favourites"}
      aria-pressed={saved}
      className={[
        "inline-flex items-center justify-center gap-1.5 rounded-full font-medium",
        "transition-colors duration-150 focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        iconOnly
          ? "size-8 bg-surface/80 shadow-card backdrop-blur-sm hover:bg-surface"
          : "h-10 px-4 text-sm",
        saved ? "text-danger hover:text-danger/80" : "text-muted hover:text-danger",
      ].join(" ")}
    >
      <svg
        className="size-5 shrink-0"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      {!iconOnly && (saved ? "Saved" : "Save")}
    </button>
  );
}
