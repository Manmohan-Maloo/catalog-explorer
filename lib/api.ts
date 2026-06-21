import type { Category, Item, ProductsResponse } from "@/types";

const BASE = "https://dummyjson.com";

export async function getProducts(params?: {
  limit?: number;
  skip?: number;
  search?: string;
  category?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}): Promise<ProductsResponse> {
  const { limit = 20, skip = 0, search, category, sortBy, order } =
    params ?? {};

  const qs = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });
  if (sortBy) qs.set("sortBy", sortBy);
  if (order) qs.set("order", order);

  let url: string;
  // DummyJSON has no combined search+category endpoint — category wins; caller filters search client-side.
  if (category) {
    url = `${BASE}/products/category/${encodeURIComponent(category)}?${qs}`;
  } else if (search) {
    qs.set("q", search);
    url = `${BASE}/products/search?${qs}`;
  } else {
    url = `${BASE}/products?${qs}`;
  }

  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
  return res.json() as Promise<ProductsResponse>;
}

export async function getProduct(id: number): Promise<Item> {
  const res = await fetch(`${BASE}/products/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Product ${id} not found: ${res.status}`);
  return res.json() as Promise<Item>;
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE}/products/categories`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status}`);
  return res.json() as Promise<Category[]>;
}
