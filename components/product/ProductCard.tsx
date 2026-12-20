
import Image from "next/image";
import Link from "next/link";
import { IndianRupee, ArrowUpRight } from "lucide-react";
import { Product } from "@/types/product";

export default function ProductCard({
  product,
  locale,
}: {
  product: Product;
  locale: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  const hasDiscount =
    product.originalPrice != null &&
    product.originalPrice > product.price;

  const discount = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) /
          product.originalPrice!) *
          100
      )
    : 0;

  const rating = Math.min(5, Math.max(0, product.rating ?? 0));

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(isArabic ? "ar-IN" : "en-IN").format(price);

  return (
    <article
      dir={isArabic ? "rtl" : "ltr"}
      className="group min-w-0"
    >
      {/* Product image */}
      <Link
        href={`/${locale}/products/${product.slug}`}
        className="relative block overflow-hidden bg-[#F5F3EE]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src={product.images?.[0] || "/images/products/p-placeholder.jpg"}
            alt={product.name[locale]}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Discount badge */}
        {hasDiscount && (
          <span className="absolute start-3 top-3 bg-[#154415] px-3 py-1.5 text-[10px] tracking-wider text-white">
            {isArabic ? `${discount}% خصم` : `${discount}% OFF`}
          </span>
        )}

        {/* View product interaction */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-white/95 px-4 py-3 text-center text-xs tracking-[0.15em] text-[#154415] backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
          <span className="inline-flex items-center gap-2">
            {isArabic ? "عرض المنتج" : "VIEW PRODUCT"}
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </Link>

      {/* Product information */}
      <div className="pt-4">
        {product.category?.name?.[locale] && (
          <p className="mb-1.5 text-[10px] tracking-[0.18em] text-[#A17D45] uppercase">
            {product.category.name[locale]}
          </p>
        )}

        <Link href={`/${locale}/products/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-11 font-serif text-base leading-6 text-[#154415] transition-opacity hover:opacity-65 sm:text-lg">
            {product.name[locale]}
          </h3>
        </Link>

        {/* Rating - only when reviews exist */}
        {(product.reviewsCount ?? 0) > 0 && (
          <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500">
            <span className="tracking-wider text-[#B18B50]">
              {"★".repeat(Math.round(rating))}
            </span>
            <span>
              ({product.reviewsCount})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-0.5 text-base font-medium text-[#154415]">
            <IndianRupee className="size-3.5" />
            {formatPrice(product.price)}
          </span>

          {hasDiscount && (
            <span className="inline-flex items-center gap-0.5 text-sm text-neutral-400 line-through">
              <IndianRupee className="size-3" />
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
