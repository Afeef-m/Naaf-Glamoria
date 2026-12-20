import ProductListClient from "@/components/product/ProductListClient";
import { Product } from "@/types/product";

type ProductResponse = {
  success: boolean;
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
};

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    search?: string;
    category?: string;
  }>;
}) {
  const { locale } = await params;
  const { search, category } = await searchParams;

  const finalLocale = locale === "ar" ? "ar" : "en";
  const initialSearch = search?.trim() ?? "";

  const query = new URLSearchParams({
    page: "1",
    limit: "12",
    sort: "createdAt",
    order: "desc",
  });
  if (category) {
    query.set("category", category);
  }

  if (initialSearch) {
    query.set("search", initialSearch);
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?${query.toString()}`,
    { next: { revalidate: 60 } },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ProductResponse = await res.json();

  return (
    <ProductListClient
      key={`${finalLocale}-${initialSearch}-${category ?? ""}`}
      initialProducts={data.products}
      initialPagination={data.pagination}
      initialSearch={initialSearch}
      initialCategory={category ?? ""}
      locale={finalLocale}
    />
  );
}
