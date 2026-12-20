
import Image from "next/image";
import Link from "next/link";

export default function OurStory({
  locale,
}: {
  locale: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-[#FAF9F6] px-5 py-16 sm:px-8 lg:px-14 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">

        {/* Image */}
        <div className="relative aspect-4/5 overflow-hidden bg-[#EDE9E0]">
          <Image
            src="/images/our-story.png"
            alt="Naaf Glamoria jewellery collection"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="max-w-xl">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#A17D45]">
            NAAF GLAMORIA
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#154415] sm:text-5xl">
            {isArabic ? "فن الأناقة" : "The Art of Elegance"}
          </h2>

          <h3 className="mt-6 font-serif text-2xl leading-snug text-[#154415]">
            {isArabic
              ? "مجوهرات تروي قصتك"
              : "Jewellery That Tells Your Story"}
          </h3>

          <p className="mt-5 text-sm leading-8 text-[#77776F]">
            {isArabic
              ? "نؤمن بأن كل قطعة مجوهرات تحمل معنى خاصًا. اكتشفي مجموعتنا المختارة بعناية لتضيف لمسة من الأناقة إلى لحظاتك المميزة."
              : "We believe every piece of jewellery carries a special meaning. Discover our thoughtfully curated collection, designed to bring elegance to your most memorable moments."}
          </p>

          <Link
            href={`/${locale}/about`}
            className="mt-8 inline-flex items-center gap-4 border-b border-[#154415] pb-2 text-xs tracking-[0.18em] text-[#154415] transition-opacity hover:opacity-60"
          >
            {isArabic ? "اكتشفي قصتنا" : "DISCOVER OUR STORY"}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
