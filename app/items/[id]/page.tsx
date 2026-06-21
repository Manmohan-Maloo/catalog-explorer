import { Fragment } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProduct } from "@/lib/api";
import { getSalePrice, formatPrice, formatCategory } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { ProductImageCarousel } from "@/components/catalog/ProductImageCarousel";
import { ProductActions } from "@/components/catalog/ProductActions";
import { PageWrapper } from "@/components/layout/PageWrapper";

interface ItemPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ItemPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = await getProduct(Number(id)).catch(() => null);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function ItemPage({ params }: ItemPageProps) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) notFound();

  const item = await getProduct(numId).catch(() => null);
  if (!item) notFound();

  const salePrice = getSalePrice(item.price, item.discountPercentage);

  const statusVariant = {
    "In Stock":     "success",
    "Low Stock":    "warning",
    "Out of Stock": "danger",
  } satisfies Record<string, "success" | "warning" | "danger">;

  const displayImages = item.images.length > 0 ? item.images : [item.thumbnail];

  // Include availability/stock so ProductActions can enforce the out-of-stock guard.
  const actionItem = {
    id: item.id,
    title: item.title,
    description: item.description,
    price: item.price,
    discountPercentage: item.discountPercentage,
    rating: item.rating,
    category: item.category,
    thumbnail: item.thumbnail,
    availabilityStatus: item.availabilityStatus,
    stock: item.stock,
  };

  const isOutOfStock = item.availabilityStatus === "Out of Stock";

  return (
    <PageWrapper>
      <Link
        href="/"
        aria-label="Back to catalog"
        className="mb-4 inline-flex items-center justify-center rounded-lg p-1.5 text-muted hover:bg-surface-raised hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="lg:sticky lg:top-20">
          <ProductImageCarousel images={displayImages} title={item.title} />
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <Badge variant="primary" size="sm" className="capitalize">
              {formatCategory(item.category)}
            </Badge>
            <h1 className="mt-2 text-2xl font-bold text-foreground">{item.title}</h1>
            <p className="mt-1 text-sm text-foreground-subtle">{item.brand}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-foreground">{formatPrice(salePrice)}</span>
            {item.discountPercentage > 0 && (
              <>
                <span className="text-lg text-muted line-through">{formatPrice(item.price)}</span>
                <Badge variant="danger" size="sm">-{item.discountPercentage.toFixed(0)}%</Badge>
              </>
            )}
          </div>

          <StarRating
            rating={item.rating}
            reviewCount={item.reviews.length}
            className="text-sm text-foreground-subtle gap-2"
          />

          <Badge variant={statusVariant[item.availabilityStatus]}>
            {item.availabilityStatus}
          </Badge>

          <p className="text-foreground-subtle">{item.description}</p>

          <ProductActions item={actionItem} isOutOfStock={isOutOfStock} />

          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-border bg-surface p-3 text-sm">
            {(
              [
                ["SKU",        item.sku],
                ["Stock",      `${item.stock} units`],
                ["Weight",     `${item.weight} kg`],
                ["Min. Order", String(item.minimumOrderQuantity)],
                ["Warranty",   item.warrantyInformation],
                ["Shipping",   item.shippingInformation],
                ["Returns",    item.returnPolicy],
              ] as [string, string][]
            ).map(([label, value]) => (
              <Fragment key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="text-foreground">{value}</dd>
              </Fragment>
            ))}
          </dl>

          {item.reviews.length > 0 && (
            <section>
              <h2 className="mb-3 font-semibold text-foreground">Reviews</h2>
              <ul className="space-y-3">
                {item.reviews.map((review, i) => (
                  <li key={i} className="rounded-lg border border-border bg-surface p-2.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{review.reviewerName}</span>
                      <span aria-label={`${review.rating} out of 5 stars`}>
                        <span className="text-star">{"★".repeat(review.rating)}</span>
                        <span className="text-muted opacity-30">{"★".repeat(5 - review.rating)}</span>
                      </span>
                    </div>
                    <p className="mt-1 text-foreground-subtle">{review.comment}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
