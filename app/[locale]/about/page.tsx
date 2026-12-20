
import Link from "next/link";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-[#FAF9F6] text-[#154415]"
    >
      {/* Hero */}
      <section className="px-6 pb-20 pt-32 text-center sm:pt-36 md:pb-28 md:pt-48 lg:pt-52">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#A17D45]">
          NAAF GLAMORIA
        </p>

        <h1 className="font-serif text-4xl md:text-6xl">
          {isArabic ? "قصتنا" : "Our Story"}
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#77776F] md:text-base">
          {isArabic
            ? "مرحباً بكِ في عالم ناعف غلاموريا، حيث تلتقي الأناقة بالجمال وتصبح التفاصيل الصغيرة جزءاً من أسلوبكِ الخاص."
            : "Welcome to Naaf Glamoria, where elegance meets beauty and the smallest details become part of your personal style."}
        </p>
      </section>

      {/* Brand introduction */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 md:grid-cols-2 md:gap-20 md:px-10 md:pb-28">
        <div className="flex min-h-[350px] items-center justify-center bg-[#EAE5DA] px-8 py-16 md:min-h-[480px]">
          <div className="text-center">
            <p className="font-serif text-5xl tracking-wide md:text-7xl">
              NAAF
            </p>
            <p className="mt-2 text-sm tracking-[0.4em]">
              GLAMORIA
            </p>
            <div className="mx-auto mt-8 h-px w-20 bg-[#A17D45]" />
            <p className="mt-6 font-serif text-xl italic text-[#77776F]">
              {isArabic ? "أناقة في كل تفصيلة" : "Elegance in every detail"}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A17D45]">
            {isArabic ? "من نحن" : "WHO WE ARE"}
          </p>

          <h2 className="font-serif text-3xl leading-snug md:text-5xl">
            {isArabic
              ? "جمال يعبر عن أسلوبكِ"
              : "Beauty That Reflects Your Style"}
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#77776F]">
            {isArabic
              ? "ناعف غلاموريا هي وجهتكِ لاكتشاف المجوهرات التي تضيف لمسة من الجمال والأناقة إلى إطلالتكِ. نؤمن بأن المجوهرات ليست مجرد إكسسوار، بل تعبير عن الذوق والشخصية واللحظات المميزة."
              : "Naaf Glamoria is a destination for discovering jewellery that brings beauty and elegance to your style. We believe jewellery is more than an accessory; it is an expression of personal taste, individuality and meaningful moments."}
          </p>

          <p className="mt-5 text-sm leading-8 text-[#77776F]">
            {isArabic
              ? "من الإطلالات اليومية إلى المناسبات الخاصة، ندعوكِ لاكتشاف قطع تناسب أسلوبكِ وتجعلكِ تشعرين بالتميز."
              : "From everyday looks to special occasions, we invite you to explore pieces that complement your style and make every moment feel special."}
          </p>

          <Link
            href={`/${locale}/products`}
            className="mt-8 inline-flex border border-[#154415] px-8 py-4 text-xs uppercase tracking-[0.2em] transition hover:bg-[#154415] hover:text-white"
          >
            {isArabic ? "اكتشفي مجموعتنا" : "Discover Our Collection"}
          </Link>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#154415] px-6 py-20 text-center text-[#FAF9F6] md:py-28">
        <p className="mb-6 text-xs tracking-[0.35em] text-[#D5BD91]">
          OUR PHILOSOPHY
        </p>

        <h2 className="mx-auto max-w-4xl font-serif text-3xl leading-relaxed md:text-5xl">
          {isArabic
            ? "نؤمن أن الأناقة الحقيقية تبدأ من التفاصيل."
            : "We believe true elegance begins with the details."}
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#E0E5DB]">
          {isArabic
            ? "نسعى إلى تقديم تجربة تجمع بين الجمال والبساطة والاهتمام بكل تفصيلة."
            : "Our approach celebrates beauty, simplicity and thoughtful attention to every detail."}
        </p>
      </section>

      {/* What matters to us */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-[#A17D45]">
            {isArabic ? "عالم ناعف غلاموريا" : "THE NAAF GLAMORIA EXPERIENCE"}
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-4xl">
            {isArabic ? "ما نحتفي به" : "What We Celebrate"}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 text-center sm:grid-cols-3">
          {[
            {
              number: "01",
              title: isArabic ? "الجمال" : "Beauty",
              description: isArabic
                ? "قطع تضيف لمسة جميلة إلى أسلوبكِ."
                : "Pieces that bring a beautiful touch to your style.",
            },
            {
              number: "02",
              title: isArabic ? "التفرد" : "Individuality",
              description: isArabic
                ? "اختيارات تعبر عن شخصيتكِ وذوقكِ."
                : "Choices that reflect your personality and taste.",
            },
            {
              number: "03",
              title: isArabic ? "الأناقة" : "Elegance",
              description: isArabic
                ? "جمال بسيط يناسب اللحظات المختلفة."
                : "Effortless beauty for life's different moments.",
            },
          ].map((item) => (
            <article
              key={item.number}
              className="border-t border-[#DED8CC] px-5 py-8"
            >
              <span className="text-xs tracking-[0.25em] text-[#A17D45]">
                {item.number}
              </span>

              <h3 className="mt-5 font-serif text-2xl">
                {item.title}
              </h3>

              <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#77776F]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#E6E0D5] px-6 py-20 text-center">
        <h2 className="font-serif text-3xl md:text-4xl">
          {isArabic ? "اكتشفي عالمنا" : "Explore Our World"}
        </h2>

        <Link
          href={`/${locale}/products`}
          className="mt-8 inline-flex bg-[#154415] px-9 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#A17D45]"
        >
          {isArabic ? "تسوقي الآن" : "Shop Now"}
        </Link>
      </section>
    </main>
  );
}
