import type { Metadata } from "next";
import { CartView } from "@/components/catalog/CartView";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your selected items and proceed to checkout.",
};

export default function CartPage() {
  return (
    <PageWrapper>
      <CartView />
    </PageWrapper>
  );
}
