"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/hooks/useCart";
import { formatPrice, formatINR, formatCategory, getSalePrice, USD_TO_INR } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { CartItem } from "@/types";

const FREE_SHIPPING_INR = 1499;
const SHIPPING_FEE_INR = 99;
const DISCOUNT_BADGE_THRESHOLD = 5;

function CartHero({ count }: { count: number }) {
  return (
    <div
      className="relative mb-6 overflow-hidden rounded-2xl"
      style={{ background: "linear-gradient(120deg, #2c1a0e 0%, #7c5535 60%, #c4a882 100%)" }}
    >
      <div className="relative flex min-h-40 items-center px-6 py-8 sm:px-10">
        <div className="z-10 flex items-center gap-5">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 shadow-card backdrop-blur-sm">
            <svg className="size-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              My Cart{count > 0 && <span className="text-white/70"> ({count} {count === 1 ? "item" : "items"})</span>}
            </h1>
            <p className="mt-0.5 text-sm text-white/70 sm:text-base">
              Review your items and proceed to checkout.
            </p>
          </div>
        </div>
        <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-64 overflow-hidden sm:block">
          <div className="absolute right-6 top-2 size-32 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          <div className="absolute right-28 top-6 size-20 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }} />
          <div className="absolute right-2 top-16 size-16 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />
          <div className="absolute right-20 bottom-2 size-24 rounded-full" style={{ background: "rgba(255,255,255,0.07)" }} />
        </div>
      </div>
    </div>
  );
}

function CartItemImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-surface-raised">
        <svg className="size-8 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover transition-transform duration-300 hover:scale-105"
      sizes="112px"
      onError={() => setError(true)}
    />
  );
}

function QuantityStepper({ value, max, onDecrement, onIncrement, onChange }: {
  value: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex h-8 items-center rounded-lg border border-border bg-background">
      <button type="button" onClick={onDecrement} aria-label="Decrease quantity"
        className="flex size-8 shrink-0 items-center justify-center rounded-l-lg text-muted transition-colors hover:bg-surface-raised hover:text-foreground">
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" d="M5 12h14" />
        </svg>
      </button>
      <input
        type="number" min={1} max={max} value={value}
        onChange={(e) => onChange(Math.max(1, Math.min(max, Number(e.target.value) || 1)))}
        className="w-10 bg-transparent text-center text-sm font-semibold text-foreground focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        aria-label="Quantity"
      />
      <button type="button" onClick={onIncrement} aria-label="Increase quantity"
        disabled={value >= max}
        className="flex size-8 shrink-0 items-center justify-center rounded-r-lg text-muted transition-colors hover:bg-surface-raised hover:text-foreground disabled:pointer-events-none disabled:opacity-40">
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}

function CartItemRow({ item, onRemove, onUpdateQuantity }: {
  item: CartItem;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, qty: number) => void;
}) {
  const salePrice = getSalePrice(item.price, item.discountPercentage);
  const hasDiscount = item.discountPercentage >= DISCOUNT_BADGE_THRESHOLD;
  const maxQty = item.stock ?? 99;

  return (
    <article className="flex gap-4 rounded-xl border border-border bg-surface p-4 shadow-card">
      <Link href={`/items/${item.id}`} className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-surface-raised sm:size-28">
        <CartItemImage src={item.thumbnail} alt={item.title} />
        {hasDiscount && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold text-danger-fg">
            -{item.discountPercentage.toFixed(0)}%
          </span>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Badge variant="primary" size="sm" className="capitalize mb-1">{formatCategory(item.category)}</Badge>
            <Link href={`/items/${item.id}`}>
              <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors hover:text-primary sm:text-base">
                {item.title}
              </h2>
            </Link>
          </div>
          <button type="button" onClick={() => onRemove(item.id)} aria-label="Remove item"
            className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-raised hover:text-danger">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
            </svg>
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <QuantityStepper
              value={item.quantity}
              max={maxQty}
              onDecrement={() => onUpdateQuantity(item.id, item.quantity - 1)}
              onIncrement={() => onUpdateQuantity(item.id, item.quantity + 1)}
              onChange={(v) => onUpdateQuantity(item.id, v)}
            />
            {item.stock !== undefined && item.stock <= 10 && (
              <span className="text-xs text-warning">Only {item.stock} left</span>
            )}
          </div>
          <div className="text-right">
            <p className="text-base font-bold text-foreground">{formatPrice(salePrice * item.quantity)}</p>
            {hasDiscount && <p className="text-xs text-muted line-through">{formatPrice(item.price * item.quantity)}</p>}
            {item.quantity > 1 && <p className="text-xs text-muted">{formatPrice(salePrice)} each</p>}
          </div>
        </div>
      </div>
    </article>
  );
}

function OrderSummary({ subtotal, originalTotal, savings, itemCount, onCheckout }: {
  subtotal: number;
  originalTotal: number;
  savings: number;
  itemCount: number;
  onCheckout: () => void;
}) {
  const subtotalINR = subtotal * USD_TO_INR;
  const originalTotalINR = originalTotal * USD_TO_INR;
  const savingsINR = savings * USD_TO_INR;
  const shipping = subtotalINR >= FREE_SHIPPING_INR ? 0 : SHIPPING_FEE_INR;
  const totalINR = subtotalINR + shipping;
  const remaining = FREE_SHIPPING_INR - subtotalINR;

  return (
    <div className="rounded-xl border border-border bg-surface shadow-card">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold text-foreground">Order Summary</h2>
      </div>
      <div className="space-y-3 px-5 py-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-subtle">Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
          <span className="text-foreground">{formatINR(originalTotalINR)}</span>
        </div>
        {savingsINR > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-success">Discount savings</span>
            <span className="font-medium text-success">-{formatINR(savingsINR)}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-subtle">Shipping</span>
          {shipping === 0
            ? <span className="font-medium text-success">Free</span>
            : <span className="text-foreground">{formatINR(shipping)}</span>
          }
        </div>
        {shipping === 0 ? (
          <p className="rounded-lg bg-success/10 px-3 py-2 text-xs text-success">🎉 You qualify for free shipping!</p>
        ) : (
          <p className="rounded-lg bg-surface-raised px-3 py-2 text-xs text-muted">
            Add {formatINR(remaining)} more for free shipping
          </p>
        )}
        <div className="border-t border-border pt-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-foreground">Total</span>
            <span className="text-lg font-bold text-foreground">{formatINR(totalINR)}</span>
          </div>
          {savingsINR > 0 && (
            <p className="mt-1 text-right text-xs text-success">You save {formatINR(savingsINR)}</p>
          )}
        </div>
      </div>
      <div className="space-y-3 px-5 pb-5">
        <Button variant="primary" size="lg" className="w-full" onClick={onCheckout}>
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Proceed to Checkout
        </Button>
        <Link href="/">
          <Button variant="ghost" size="md" className="w-full">Continue Shopping</Button>
        </Link>
      </div>
      <div className="border-t border-border px-5 py-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Secure Payment</p>
        <div className="flex flex-wrap gap-2">
          {["Visa", "Mastercard", "UPI", "Net Banking", "EMI"].map((method) => (
            <span key={method} className="rounded border border-border bg-surface-raised px-2 py-1 text-xs text-foreground-subtle">
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    if (!open) return;
    setNotified(false);
    setEmail("");
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "var(--color-overlay)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div
        className="relative w-full max-w-sm rounded-2xl bg-surface p-8 text-center shadow-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-muted hover:bg-surface-raised"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
          <svg className="size-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        {notified ? (
          <>
            <h2 className="text-xl font-bold text-foreground">You&apos;re on the list!</h2>
            <p className="mt-2 text-sm text-foreground-subtle">
              We&apos;ll email <strong>{email}</strong> the moment checkout launches.
              Your cart is saved.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-fg transition-opacity hover:opacity-90"
            >
              Got it
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-foreground">Checkout Coming Soon</h2>
            <p className="mt-2 text-sm text-foreground-subtle">
              We&apos;re building a secure payment flow. Leave your email and we&apos;ll notify you the moment it&apos;s ready. Your cart is saved.
            </p>
            <form
              className="mt-5 space-y-3"
              onSubmit={(e) => { e.preventDefault(); if (email) setNotified(true); }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-fg transition-opacity hover:opacity-90"
              >
                Notify me when checkout launches
              </button>
            </form>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full text-xs text-muted underline-offset-2 hover:underline"
            >
              No thanks, I&apos;ll check back later
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function CartView() {
  const { items, itemCount, subtotal, originalTotal, savings, removeItem, updateQuantity, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mt-16 flex flex-col items-center gap-3 text-center">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted">Loading your cart…</p>
      </div>
    );
  }

  if (itemCount === 0) {
    return (
      <>
        <CartHero count={0} />
        <div className="mt-20 flex flex-col items-center gap-4 text-center">
          <svg className="size-16 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
          </svg>
          <h2 className="text-xl font-semibold text-foreground">Your cart is empty</h2>
          <p className="max-w-sm text-foreground-subtle">
            Browse the catalog and add items you love to your cart.
          </p>
          <Link href="/">
            <Button variant="primary">Browse the catalog</Button>
          </Link>
        </div>
      </>
    );
  }

  const handleClearCart = () => {
    if (confirmClear) {
      clearCart();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
    }
  };

  return (
    <div>
      <CartHero count={itemCount} />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-muted">
              {itemCount} {itemCount === 1 ? "item" : "items"} in cart
            </h2>
            {confirmClear ? (
              <div className="flex items-center gap-3">
                <span className="text-xs text-foreground-subtle">Remove all items?</span>
                <button
                  type="button"
                  onClick={handleClearCart}
                  className="text-xs font-semibold text-danger underline-offset-2 hover:underline"
                >
                  Yes, clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-xs text-muted underline-offset-2 hover:underline"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleClearCart}
                className="text-sm text-muted underline-offset-2 transition-colors hover:text-danger hover:underline"
              >
                Clear cart
              </button>
            )}
          </div>
          {items.map((item) => (
            <CartItemRow key={item.id} item={item} onRemove={removeItem} onUpdateQuantity={updateQuantity} />
          ))}
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <OrderSummary
            subtotal={subtotal}
            originalTotal={originalTotal}
            savings={savings}
            itemCount={itemCount}
            onCheckout={() => setCheckoutOpen(true)}
          />
        </div>
      </div>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}
