
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight, ShoppingBag, Trash2 } from "lucide-react";

import ProductCard from "@/components/product/ProductCard";
import { getProductsClient } from "@/lib/api/product";
import type { Product } from "@/types/product";

type Props = {
  locale: "en" | "ar";
};

export default function WishlistClient({ locale }: Props) {
  const isArabic = locale === "ar";

  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load wishlist IDs and product catalogue
  useEffect(() => {
    let cancelled = false;

    const loadWishlist = async () => {
      setLoading(true);
      setError("");

      try {
        const saved: unknown = JSON.parse(
          localStorage.getItem("naaf-wishlist") || "[]"
        );

        const ids = Array.isArray(saved)
          ? saved.filter((id): id is string => typeof id === "string")
          : [];

        if (cancelled) return;

        setWishlistIds(ids);

        if (ids.length === 0) {
          setProducts([]);
          return;
        }

        const response = await getProductsClient(
          "?page=1&limit=50"
        );

        if (cancelled) return;

        if (!response.success || !Array.isArray(response.products)) {
          throw new Error("Unable to load wishlist products.");
        }

        const savedProducts = ids
          .map((id) =>
            response.products.find((product) => product._id === id)
          )
          .filter((product): product is Product => Boolean(product));

        setProducts(savedProducts);
      } catch {
        if (!cancelled) {
          setError(
            isArabic
              ? "تعذر تحميل قائمة الأمنيات."
              : "Unable to load your wishlist. Please try again."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadWishlist();

    return () => {
      cancelled = true;
    };
  }, [isArabic]);

  // Remove product
  const removeProduct = (productId: string) => {
    const updatedIds = wishlistIds.filter((id) => id !== productId);

    localStorage.setItem("naaf-wishlist", JSON.stringify(updatedIds));

    setWishlistIds(updatedIds);
    setProducts((current) =>
      current.filter((product) => product._id !== productId)
    );

    window.dispatchEvent(new Event("naaf-wishlist-updated"));
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#FAF9F6] text-[#154415]"
    >
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pt-40">

        {/* Header */}
        <div className="border-b border-[#E8E2D7] pb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Heart
              size={27}
              strokeWidth={1.3}
              className="text-[#A17D45]"
            />
          </div>

          <p className="mb-3 text-[10px] tracking-[0.35em] text-[#A17D45]">
            NAAF GLAMORIA
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            {isArabic ? "قائمة أمنياتي" : "My Wishlist"}
          </h1>

          <p className="mt-4 text-sm text-neutral-500">
            {isArabic
              ? `لديك ${wishlistIds.length} منتجات محفوظة`
              : `${wishlistIds.length} saved ${
                  wishlistIds.length === 1 ? "product" : "products"
                }`}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-24 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#E5DDCF] border-t-[#154415]" />
            <p className="mt-5 text-sm text-neutral-500">
              {isArabic ? "جارٍ تحميل المنتجات..." : "Loading wishlist..."}
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="py-20 text-center">
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 border border-[#154415] px-6 py-3 text-xs tracking-widest"
            >
              {isArabic ? "إعادة المحاولة" : "TRY AGAIN"}
            </button>
          </div>
        )}

        {/* Empty Wishlist */}
        {!loading && !error && products.length === 0 && (
          <div className="mx-auto flex max-w-lg flex-col items-center py-20 text-center sm:py-28">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F0EDE5]">
              <Heart
                size={34}
                strokeWidth={1.2}
                className="text-[#A17D45]"
              />
            </div>

            <h2 className="mt-7 font-serif text-2xl sm:text-3xl">
              {isArabic ? "قائمة أمنياتك فارغة" : "Your wishlist is empty"}
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-500">
              {isArabic
                ? "اكتشفي مجموعتنا المميزة واحفظي القطع التي تحبينها هنا."
                : "Discover our beautiful collection and save the pieces you love for later."}
            </p>

            <Link
              href={`/${locale}/products`}
              className="mt-8 inline-flex items-center gap-3 bg-[#154415] px-8 py-4 text-xs tracking-[0.15em] text-white transition hover:bg-[#A17D45]"
            >
              <ShoppingBag size={16} />
              {isArabic ? "تسوقي الآن" : "EXPLORE COLLECTION"}
            </Link>
          </div>
        )}

        {/* Wishlist Products */}
        {!loading && !error && products.length > 0 && (
          <>
            <div className="mb-8 mt-10 flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl">
                {isArabic ? "المنتجات المحفوظة" : "Saved Pieces"}
              </h2>

              <Link
                href={`/${locale}/products`}
                className="flex items-center gap-2 border-b border-[#154415] pb-1 text-xs tracking-wider transition-opacity hover:opacity-60"
              >
                {isArabic ? "متابعة التسوق" : "CONTINUE SHOPPING"}
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {products.map((product) => (
                <div key={product._id} className="relative min-w-0">
                  <ProductCard product={product} locale={locale} />

                  <button
                    type="button"
                    onClick={() => removeProduct(product._id)}
                    aria-label={
                      isArabic
                        ? `إزالة ${product.name.ar}`
                        : `Remove ${product.name.en} from wishlist`
                    }
                    className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#154415] shadow-md transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} strokeWidth={1.7} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
