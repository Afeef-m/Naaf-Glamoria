
import Link from "next/link";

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

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/categories`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch collections");
  }

  const data: CategoryResponse = await res.json();
  const categories = data.categories ?? [];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-[#FAF9F6] text-[#154415]"
    >
      {/* Hero */}
      <section className="px-6 pb-16 pt-32 text-center sm:pt-36 md:pb-20 md:pt-48 lg:pt-52">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A17D45]">
          NAAF GLAMORIA
        </p>

        <h1 className="font-serif text-4xl md:text-6xl">
          {isArabic ? "مجموعاتنا" : "Our Collections"}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#77776F] md:text-base">
          {isArabic
            ? "اكتشفي مجموعات مختارة من المجوهرات التي تجمع بين الأناقة والجمال الخالد."
            : "Discover thoughtfully curated jewellery collections designed to celebrate elegance and timeless beauty."}
        </p>
      </section>

      {/* Collection Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Link
                key={category._id}
                href={`/${locale}/products?category=${encodeURIComponent(category._id)}`}
                className="group relative flex min-h-70 flex-col justify-between overflow-hidden border border-[#E6E0D5] bg-white p-8 transition duration-300 hover:border-[#A17D45] md:min-h-85 md:p-10"
              >
                <span className="text-xs tracking-[0.25em] text-[#A17D45]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h2 className="font-serif text-3xl transition-transform duration-300 group-hover:translate-x-1 md:text-4xl">
                    {category.name[isArabic ? "ar" : "en"]}
                  </h2>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E9E5DC] pt-5">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#77776F]">
                      {isArabic ? "اكتشفي المجموعة" : "Explore Collection"}
                    </span>

                    <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                      {isArabic ? "←" : "→"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="font-serif text-2xl">
              {isArabic
                ? "المجموعات قادمة قريباً"
                : "Collections Coming Soon"}
            </h2>
          </div>
        )}
      </section>

      {/* Closing statement */}
      <section className="border-t border-[#E6E0D5] px-6 py-20 text-center">
        <p className="font-serif text-2xl italic text-[#154415] md:text-3xl">
          {isArabic
            ? "كل قطعة تحكي قصة."
            : "Every piece tells a story."}
        </p>
      </section>
    </main>
  );
}
