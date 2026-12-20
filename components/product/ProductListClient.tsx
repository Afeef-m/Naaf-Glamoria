"use client";

import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import ProductCard from "@/components/product/ProductCard";
import { Product } from "@/types/product";
import { getProductsClient } from "@/lib/api/product";
import { clientFetch } from "@/lib/api/client";

type Pagination = {
  total: number;
  page: number;
  limit: number;
  pages: number;
};

type ProductResponse = {
  success: boolean;
  products: Product[];
  pagination: Pagination;
};

type Category = {
  _id: string;
  name: {
    en: string;
    ar: string;
  };
  slug: string;
};

type CategoryResponse = {
  success: boolean;
  categories: Category[];
};

type Props = {
  initialProducts: Product[];
  initialPagination: Pagination;
  initialSearch: string;
  initialCategory: string;
  locale: "en" | "ar";
};

export default function ProductListClient({
  initialProducts,
  initialPagination,
  initialSearch,
  initialCategory,
  locale,
}: Props) {
  const isArabic = locale === "ar";

  const [search, setSearch] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMinPrice, setAppliedMinPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");

  // Sorting and pagination
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  //   useEffect(() => {
  //   setSearch(initialSearch);
  //   setDebouncedSearch(initialSearch);
  //   setPage(1);
  // }, [initialSearch]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch categories
  const { data: categoryData } = useQuery<CategoryResponse>({
    queryKey: ["categories"],
    queryFn: () => clientFetch<CategoryResponse>("/categories"),
    staleTime: 5 * 60 * 1000,
  });

  const categories = categoryData?.categories ?? [];

  // Build product API query
  const fetchProducts = async (): Promise<ProductResponse> => {
    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", "12");

    if (debouncedSearch) {
      params.set("search", debouncedSearch);
    }

    if (category) {
      params.set("category", category);
    }

    if (appliedMinPrice) {
      params.set("minPrice", appliedMinPrice);
    }

    if (appliedMaxPrice) {
      params.set("maxPrice", appliedMaxPrice);
    }

    if (sort === "price-low") {
      params.set("sort", "price");
      params.set("order", "asc");
    } else if (sort === "price-high") {
      params.set("sort", "price");
      params.set("order", "desc");
    } else {
      params.set("sort", "createdAt");
      params.set("order", "desc");
    }

    return getProductsClient(`?${params.toString()}`);
  };

  // Fetch filtered products
  const { data, isFetching, isError } = useQuery<ProductResponse>({
    queryKey: [
      "products",
      debouncedSearch,
      category,
      appliedMinPrice,
      appliedMaxPrice,
      sort,
      page,
    ],
    queryFn: fetchProducts,
    initialData: {
      success: true,
      products: initialProducts,
      pagination: initialPagination,
    },
    placeholderData: keepPreviousData,
  });

  const products = data?.products ?? [];
  const pagination = data?.pagination;

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setAppliedMinPrice("");
    setAppliedMaxPrice("");
    setSort("newest");
    setPage(1);
  };

  // Apply price filter
  const applyPriceFilter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const min = minPrice.trim();
    const max = maxPrice.trim();

    if (
      (min && (!Number.isFinite(Number(min)) || Number(min) < 0)) ||
      (max && (!Number.isFinite(Number(max)) || Number(max) < 0))
    ) {
      return;
    }

    if (min && max && Number(min) > Number(max)) {
      return;
    }

    setAppliedMinPrice(min);
    setAppliedMaxPrice(max);
    setPage(1);
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-6 md:px-8 md:pt-44 lg:pt-48"
    >
      {/* Page heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-wide text-[#292820] md:text-3xl">
          {isArabic ? "تسوقي مجموعتنا" : "Shop Our Collection"}
        </h1>

        <p className="mt-2 text-sm text-[#85847C]">
          {isArabic
            ? "اكتشفي مجموعتنا من المجوهرات"
            : "Explore our jewellery collection"}
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder={
              isArabic ? "ابحثي عن المنتجات..." : "Search products..."
            }
            className="w-full rounded-md border border-[#E5E1D8] bg-white px-4 py-3 text-sm text-[#292820] outline-none transition focus:border-[#BD985D]"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8 border border-[#E9E5DC] bg-[#FAF9F6] p-4 md:p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#292820]">
            {isArabic ? "تصفية المنتجات" : "Filter Products"}
          </h2>

          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-medium text-[#A17D45] underline underline-offset-4"
          >
            {isArabic ? "مسح الكل" : "Clear all"}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Category */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#77776F]">
              {isArabic ? "الفئة" : "Category"}
            </label>

            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-md border border-[#E5E1D8] bg-white px-3 py-3 text-sm outline-none focus:border-[#BD985D]"
            >
              <option value="">
                {isArabic ? "جميع الفئات" : "All Categories"}
              </option>

              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name[locale]}
                </option>
              ))}
            </select>
          </div>

          {/* Price range */}
          <form onSubmit={applyPriceFilter}>
            <label className="mb-2 block text-xs font-medium text-[#77776F]">
              {isArabic ? "نطاق السعر" : "Price Range"}
            </label>

            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                placeholder={isArabic ? "الحد الأدنى" : "Min"}
                className="w-full min-w-0 rounded-md border border-[#E5E1D8] bg-white px-3 py-3 text-sm outline-none focus:border-[#BD985D]"
              />

              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                placeholder={isArabic ? "الحد الأقصى" : "Max"}
                className="w-full min-w-0 rounded-md border border-[#E5E1D8] bg-white px-3 py-3 text-sm outline-none focus:border-[#BD985D]"
              />

              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#292820] px-4 text-xs font-medium text-white transition hover:bg-[#A17D45]"
              >
                {isArabic ? "تطبيق" : "Apply"}
              </button>
            </div>
          </form>

          {/* Sorting */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#77776F]">
              {isArabic ? "ترتيب حسب" : "Sort By"}
            </label>

            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-md border border-[#E5E1D8] bg-white px-3 py-3 text-sm outline-none focus:border-[#BD985D]"
            >
              <option value="newest">{isArabic ? "الأحدث" : "Newest"}</option>

              <option value="price-low">
                {isArabic ? "السعر: من الأقل للأعلى" : "Price: Low to High"}
              </option>

              <option value="price-high">
                {isArabic ? "السعر: من الأعلى للأقل" : "Price: High to Low"}
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Results information */}
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-[#77776F]">
          {pagination?.total ?? 0} {isArabic ? "منتج" : "Products"}
        </p>

        {isFetching && (
          <span className="text-xs text-[#A17D45]">
            {isArabic ? "جاري التحميل..." : "Updating..."}
          </span>
        )}
      </div>

      {/* Error */}
      {isError && (
        <p className="py-10 text-center text-sm text-red-600">
          {isArabic
            ? "تعذر تحميل المنتجات. يرجى المحاولة مرة أخرى."
            : "Unable to load products. Please try again."}
        </p>
      )}

      {/* Product Grid */}
      {!isError && products.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} locale={locale} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isError && products.length === 0 && (
        <div className="py-20 text-center">
          <h3 className="text-lg font-medium text-[#292820]">
            {isArabic ? "لم يتم العثور على منتجات" : "No products found"}
          </h3>

          <p className="mt-2 text-sm text-[#85847C]">
            {isArabic
              ? "جربي تغيير البحث أو عوامل التصفية."
              : "Try changing your search or filters."}
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 text-sm font-medium text-[#A17D45] underline underline-offset-4"
          >
            {isArabic ? "مسح عوامل التصفية" : "Clear filters"}
          </button>
        </div>
      )}

      {/* Pagination */}
      {!isError && (pagination?.pages ?? 0) > 1 && (
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            disabled={page <= 1 || isFetching}
            onClick={() => setPage((current) => current - 1)}
            className="border border-[#E5E1D8] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isArabic ? "السابق" : "Previous"}
          </button>

          <span className="text-sm text-[#77776F]">
            {page} / {pagination?.pages ?? 1}
          </span>

          <button
            type="button"
            disabled={page >= (pagination?.pages ?? 1) || isFetching}
            onClick={() => setPage((current) => current + 1)}
            className="border border-[#E5E1D8] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isArabic ? "التالي" : "Next"}
          </button>
        </div>
      )}
    </section>
  );
}
