"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import adminApi from "@/lib/api/admin-client";
import type { Product } from "@/types/product";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary";
import Image from "next/image";

type ProductsResponse = {
  success: boolean;
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const loadProducts = useCallback(
    async (background = false) => {
      if (!background) {
        setLoading(true);
      }

      setError("");

      try {
        const response = await adminApi.get<ProductsResponse>(
          `/products?page=${page}&limit=10&search=${encodeURIComponent(search.trim())}`,
        );

        if (
          !response.data?.success ||
          !Array.isArray(response.data.products) ||
          !response.data.pagination
        ) {
          throw new Error("The server returned an invalid product list.");
        }

        setProducts(response.data.products);
        setTotalProducts(response.data.pagination.total);
        setTotalPages(Math.max(1, response.data.pagination.pages));
      } catch (err: unknown) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          window.location.assign("/admin/login");
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load products. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    },
    [page, search],
  );

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Delete "${product.name.en}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingId(product._id);
    setError("");
    setNotice("");

    try {
      const response = await adminApi.delete(
        `/products/${encodeURIComponent(product._id)}`,
      );

      if (response.data?.success !== true) {
        throw new Error(response.data?.message || "Product deletion failed.");
      }

      setProducts((current) =>
        current.filter((item) => item._id !== product._id),
      );
      setNotice(`${product.name.en} was deleted successfully.`);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        window.location.assign("/admin/login");
        return;
      }

      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || "Unable to delete product."
          : err instanceof Error
            ? err.message
            : "Unable to delete product.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price);

  return (
    <main className="min-h-screen bg-neutral-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/admin/dashboard"
              className="text-sm text-neutral-500 hover:text-neutral-900"
            >
              ← Back to dashboard
            </Link>

            <h1 className="mt-3 text-3xl font-semibold text-neutral-900">
              Products
            </h1>

            <p className="mt-1 text-sm text-neutral-600">
              Manage your Naaf Glamoria jewellery catalogue.
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700"
          >
            + Add product
          </Link>
        </div>

        <section className="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">All products</h2>
              <p className="mt-1 text-sm text-neutral-500">
                {totalProducts} products in your catalogue
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-neutral-700 sm:w-64"
              />

              <button
                type="button"
                onClick={() => void loadProducts()}
                disabled={loading}
                className="rounded-lg border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-100 disabled:opacity-50"
              >
                Refresh
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
              <button
                type="button"
                onClick={() => void loadProducts()}
                className="ml-2 font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {notice && (
            <p
              role="status"
              className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800"
            >
              {notice}
            </p>
          )}

          {loading && products.length === 0 ? (
            <p className="py-16 text-center text-sm text-neutral-500">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-medium text-neutral-800">
                {search ? "No matching products" : "No products yet"}
              </p>
              <p className="mt-2 text-sm text-neutral-500">
                {search
                  ? "Try another product name or category."
                  : "Add your first jewellery product to get started."}
              </p>

              {!search && (
                <Link
                  href="/admin/products/new"
                  className="mt-4 inline-block rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white"
                >
                  Add your first product
                </Link>
              )}
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-lg border border-neutral-200">
              <table className="w-full min-w-237.5 text-left text-sm">
                <thead className="bg-neutral-50">
                  <tr className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
                    <th className="w-[36%] px-5 py-4 font-medium">Product</th>
                    <th className="w-[16%] px-4 py-4 font-medium">Category</th>
                    <th className="w-[16%] px-4 py-4 font-medium">Price</th>
                    <th className="w-[10%] px-4 py-4 font-medium">Stock</th>
                    <th className="w-[10%] px-4 py-4 font-medium">Featured</th>
                    <th className="w-[12%] px-4 py-4 text-right font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr
                      key={product._id}
                      className="border-b border-neutral-100 last:border-0 transition-colors hover:bg-neutral-50/70"
                    >
                      {/* Product */}
                      <td className="px-5 py-4">
                        <div className="flex min-w-0 items-center gap-4">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
                            {product.images?.[0] ? (
                              <Image
                                src={getOptimizedCloudinaryUrl(
                                  product.images[0],
                                )}
                                alt={product.name.en}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-[10px] text-neutral-400">
                                No image
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-medium text-neutral-900">
                              {product.name.en}
                            </p>
                            <p className="mt-1 truncate text-xs text-neutral-500">
                              {product.slug}
                            </p>
                            <p className="mt-1 text-xs text-neutral-400">
                              {product.images?.length ?? 0} images
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-4 text-neutral-600">
                        {product.category?.name?.en || "Uncategorized"}
                      </td>

                      {/* Price */}
                      <td className="px-4 py-4">
                        <p className="font-medium text-neutral-900">
                          {formatPrice(product.price)}
                        </p>

                        {product.originalPrice != null &&
                          product.originalPrice > product.price && (
                            <p className="mt-1 text-xs text-neutral-400 line-through">
                              {formatPrice(product.originalPrice)}
                            </p>
                          )}
                      </td>

                      {/* Stock */}
                      <td className="px-4 py-4 text-neutral-600">
                        {product.stock ?? 0}
                      </td>

                      {/* Featured */}
                      <td className="px-4 py-4">
                        {product.isFeatured ? (
                          <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                            Featured
                          </span>
                        ) : (
                          <span className="text-xs text-neutral-400">No</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/admin/products/${encodeURIComponent(product._id)}/edit`}
                            className="rounded-md border border-neutral-300 px-3 py-2 text-xs font-medium text-neutral-700 transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                          >
                            Edit
                          </Link>

                          <button
                            type="button"
                            onClick={() => void handleDelete(product)}
                            disabled={deletingId === product._id}
                            className="rounded-md border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === product._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex flex-col gap-4 border-t border-neutral-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-neutral-500">
                  Showing {totalProducts === 0 ? 0 : (page - 1) * 10 + 1}
                  {" - "}
                  {Math.min(page * 10, totalProducts)}
                  {" of "}
                  {totalProducts} products
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPage((current) => Math.max(1, current - 1))
                    }
                    disabled={page === 1 || loading}
                    className="rounded-lg border border-neutral-300 px-4 py-2 text-sm transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="px-3 text-sm text-neutral-600">
                    Page {page} of {totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    disabled={page >= totalPages || loading}
                    className="rounded-lg border border-neutral-300 px-4 py-2 text-sm transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
