
import Image from "next/image";
import Link from "next/link";

type Category = {
  _id: string;
  name: {
    en: string;
    ar: string;
  };
  slug: string;
};

type ShopByCategoryProps = {
  categories: Category[];
  locale: "en" | "ar";
};

const categoryImages: Record<string, string> = {
  rings: "/images/categories/rings.jpeg",
  earrings: "/images/categories/earrings.jpeg",
  necklaces: "/images/categories/necklaces.jpeg",
  bracelets: "/images/categories/bracelets.jpeg",
  pendants: "/images/categories/pendants.jpeg",
  "jewellery-sets": "/images/categories/jewellery-sets.jpeg",
};

export default function ShopByCategory({
  categories,
  locale,
}: ShopByCategoryProps) {
  const isArabic = locale === "ar";

  if (!categories.length) return null;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-[#FAF9F6] px-5 py-14 text-[#154415] sm:px-8 lg:px-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-[0.3em] text-[#A17D45]">
              NAAF GLAMORIA
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
              {isArabic ? "تسوقي حسب الفئة" : "Shop by Category"}
            </h2>
          </div>

          <Link
            href={`/${locale}/collections`}
            className="shrink-0 border-b border-[#154415] pb-1 text-xs tracking-wider transition-opacity hover:opacity-60 sm:text-sm"
          >
            {isArabic ? "عرض الكل" : "View All"}
          </Link>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {categories.map((category) => {
            const slug = category.slug.toLowerCase();
            const image = categoryImages[slug];

            return (
              <Link
                key={category._id}
                href={`/${locale}/products?category=${encodeURIComponent(
                  category._id
                )}`}
                className="group block"
              >
                <div className="relative aspect-4/5 overflow-hidden bg-[#EDE9E0]">
                  {image ? (
                    <Image
                      src={image}
                      alt={category.name[isArabic ? "ar" : "en"]}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="font-serif text-2xl text-[#A17D45]">
                        {category.name[isArabic ? "ar" : "en"]}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-6">
                    <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl">
                      {category.name[isArabic ? "ar" : "en"]}
                    </h3>

                    <p className="mt-2 text-[10px] tracking-[0.15em] sm:text-xs">
                      {isArabic ? "اكتشفي الآن ←" : "EXPLORE NOW →"}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
