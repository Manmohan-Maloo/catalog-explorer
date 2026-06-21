import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const USD_TO_INR = 84;

export function getSalePrice(price: number, discountPercentage: number): number {
  return price * (1 - discountPercentage / 100);
}

export function formatINR(inr: number): string {
  return `₹${Math.round(inr).toLocaleString("en-IN")}`;
}

export function formatPrice(usdPrice: number): string {
  return formatINR(usdPrice * USD_TO_INR);
}

const NON_VEG_KEYWORDS = [
  "beef", "chicken", "pork", "lamb", "mutton", "fish", "shrimp", "prawn",
  "turkey", "bacon", "ham", "sausage", "seafood", "tuna", "salmon", "crab",
  "lobster", "oyster", "steak", "meat",
] as const;

export function isNonVeg(title: string, description: string): boolean {
  const text = `${title} ${description}`.toLowerCase();
  return NON_VEG_KEYWORDS.some((kw) => text.includes(kw));
}

export function formatCategory(category: string): string {
  return category.replace(/-/g, " ");
}
