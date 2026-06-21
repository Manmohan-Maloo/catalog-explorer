import type { Metadata } from "next";
import { FavoritesGrid } from "@/components/catalog/FavoritesGrid";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your saved products.",
};

export default function FavoritesPage() {
  return (
    <PageWrapper>
      <FavoritesGrid />
    </PageWrapper>
  );
}
