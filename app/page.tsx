import { getProducts, getCategories } from "@/lib/api";
import { FilterBar } from "@/components/catalog/FilterBar";
import { HeroBanner } from "@/components/catalog/HeroBanner";
import { Pagination } from "@/components/catalog/Pagination";
import { ProductCard } from "@/components/common/ProductCard";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { isNonVeg, USD_TO_INR } from "@/lib/utils";
import type { FilterState } from "@/types";

interface HomeProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

function parseSortBy(value: string | undefined): FilterState["sortBy"] {
  const valid = ["default", "price-asc", "price-desc", "rating-desc", "title-asc"];
  return valid.includes(value ?? "") ? (value as FilterState["sortBy"]) : "default";
}

function toApiSort(sortBy: FilterState["sortBy"]): {
  sortBy?: string;
  order?: "asc" | "desc";
} {
  switch (sortBy) {
    case "price-asc":   return { sortBy: "price",  order: "asc" };
    case "price-desc":  return { sortBy: "price",  order: "desc" };
    case "rating-desc": return { sortBy: "rating", order: "desc" };
    case "title-asc":   return { sortBy: "title",  order: "asc" };
    default:            return {};
  }
}

const PAGE_SIZE = 20;
// Default max price in INR — effectively "no upper bound" for UI purposes
const DEFAULT_MAX_PRICE_INR = 840000;

export default async function HomePage({ searchParams }: HomeProps) {
  const params = await searchParams;

  const filters: FilterState = {
    category:  params.category  ?? "",
    search:    params.search    ?? "",
    // minPrice/maxPrice are in INR in the URL
    minPrice:  params.minPrice  ? Number(params.minPrice)  : 0,
    maxPrice:  params.maxPrice  ? Number(params.maxPrice)  : DEFAULT_MAX_PRICE_INR,
    minRating: params.minRating ? Number(params.minRating) : 0,
    sortBy:    parseSortBy(params.sortBy),
    page:      params.page      ? Number(params.page)      : 1,
    vegOnly:   params.vegOnly   === "true",
  };

  const { sortBy: apiSort, order } = toApiSort(filters.sortBy);

  // API doesn't support rating/price/veg filters — fetch up to 200 and paginate locally when active.
  const hasClientFilters =
    filters.minRating > 0 ||
    filters.vegOnly ||
    filters.minPrice > 0 ||
    filters.maxPrice < DEFAULT_MAX_PRICE_INR;

  const fetchLimit = hasClientFilters ? 200 : PAGE_SIZE;
  const fetchSkip  = hasClientFilters ? 0 : (filters.page - 1) * PAGE_SIZE;

  const [{ products: rawProducts, total: apiTotal }, categories] = await Promise.all([
    getProducts({
      limit: fetchLimit,
      skip:  fetchSkip,
      search:   filters.search   || undefined,
      category: filters.category || undefined,
      sortBy:   apiSort,
      order,
    }),
    getCategories(),
  ]);

  const allVisible = rawProducts.filter((p) => {
    const priceINR = p.price * USD_TO_INR;
    if (priceINR < filters.minPrice || priceINR > filters.maxPrice) return false;
    if (p.rating < filters.minRating) return false;
    if (filters.vegOnly && isNonVeg(p.title, p.description)) return false;
    // Category+search: no combined API endpoint — apply search client-side on category results.
    if (filters.category && filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !p.title.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !(p.brand ?? "").toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });

  let displayItems: typeof allVisible;
  let totalPages: number;

  if (hasClientFilters) {
    totalPages = Math.ceil(allVisible.length / PAGE_SIZE);
    const localSkip = (filters.page - 1) * PAGE_SIZE;
    displayItems = allVisible.slice(localSkip, localSkip + PAGE_SIZE);
  } else {
    // Server-side pagination is accurate when no client-only filters are active
    totalPages = Math.ceil(apiTotal / PAGE_SIZE);
    displayItems = allVisible;
  }

  function buildUrl(page: number) {
    const p = new URLSearchParams({ ...params, page: String(page) });
    return `?${p}`;
  }

  return (
    <PageWrapper>
      <HeroBanner total={apiTotal} categoriesCount={categories.length} />

      <div id="browse" className="mt-6">
        <FilterBar categories={categories} currentFilters={filters} />
      </div>

      {displayItems.length === 0 ? (
        <p className="mt-16 text-center text-muted">
          No products match your filters.
        </p>
      ) : (
        <>
          <div id="products" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {displayItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>

          <Pagination
            currentPage={filters.page}
            totalPages={totalPages}
            buildUrl={buildUrl}
          />
        </>
      )}
    </PageWrapper>
  );
}
