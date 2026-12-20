
import Link from "next/link";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  locale,
}: {
  products: Product[];
  locale: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-white px-4 py-16 sm:px-6 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-[0.3em] text-[#A17D45]">
              NAAF GLAMORIA
            </p>

            <h2 className="font-serif text-3xl text-[#154415] sm:text-4xl lg:text-5xl">
              {isArabic ? "مختاراتنا" : "Our Collection"}
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-neutral-500">
              {isArabic
                ? "اكتشفي قطعًا مميزة تضيف لمسة من الأناقة إلى إطلالتك."
                : "Discover beautiful pieces designed to add elegance to every moment."}
            </p>
          </div>

          <Link
            href={`/${locale}/products`}
            className="shrink-0 border-b border-[#154415] pb-1 text-xs tracking-wider text-[#154415] transition-opacity hover:opacity-60 sm:text-sm"
          >
            {isArabic ? "عرض جميع المنتجات" : "VIEW ALL PRODUCTS"}
          </Link>
        </div>

        {/* Product cards */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                locale={locale}
              />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-neutral-500">
            {isArabic
              ? "لا توجد منتجات متاحة حاليًا."
              : "No products available at the moment."}
          </p>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/products`}
            className="inline-flex border border-[#154415] px-8 py-3 text-xs tracking-[0.15em] text-[#154415] transition-colors hover:bg-[#154415] hover:text-white"
          >
            {isArabic ? "اكتشفي المجموعة كاملة" : "EXPLORE THE FULL COLLECTION"}
          </Link>
        </div>
      </div>
    </section>
  );
}
