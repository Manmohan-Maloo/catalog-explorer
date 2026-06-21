interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

export function StarRating({ rating, reviewCount, className = "text-xs text-foreground-subtle" }: StarRatingProps) {
  const stars = Math.round(rating);
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="text-star">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</span>
      <span>
        {rating.toFixed(1)}
        {reviewCount !== undefined && ` (${reviewCount} reviews)`}
      </span>
    </div>
  );
}
