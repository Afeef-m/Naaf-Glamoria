
import Link from "next/link";

export default async function OurValuesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const values = isArabic
    ? [
        {
          number: "01",
          title: "الجودة أولاً",
          description:
            "نؤمن بأن الجمال الحقيقي يبدأ من الاهتمام بالتفاصيل واختيار القطع بعناية.",
        },
        {
          number: "02",
          title: "أناقة خالدة",
          description:
            "نحتفي بالتصاميم التي تتجاوز صيحات الموضة وتبقى جميلة مع مرور الزمن.",
        },
        {
          number: "03",
          title: "الاهتمام بالتفاصيل",
          description:
            "كل تفصيلة مهمة. نسعى إلى تقديم تجربة مجوهرات تعكس الذوق والرقي.",
        },
        {
          number: "04",
          title: "رضا العملاء",
          description:
            "نسعى إلى جعل تجربة كل عميل مميزة من لحظة اكتشاف منتجاتنا وحتى ما بعد الشراء.",
        },
      ]
    : [
        {
          number: "01",
          title: "Quality First",
          description:
            "We believe true beauty begins with attention to detail and carefully considered choices.",
        },
        {
          number: "02",
          title: "Timeless Elegance",
          description:
            "We celebrate designs that go beyond passing trends and remain beautiful through time.",
        },
        {
          number: "03",
          title: "Attention to Detail",
          description:
            "Every detail matters. We aim to offer a jewellery experience that reflects elegance and thoughtful design.",
        },
        {
          number: "04",
          title: "Customer Experience",
          description:
            "We strive to make every customer experience special, from discovering our pieces to receiving their order.",
        },
      ];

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
          {isArabic ? "قيمنا" : "Our Values"}
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#77776F] md:text-base">
          {isArabic
            ? "قيمنا هي أساس كل ما نقوم به. فهي توجه اختياراتنا وتصاميمنا والطريقة التي نهتم بها بعملائنا."
            : "Our values are at the heart of everything we do. They guide our choices, inspire our designs and shape the way we care for our customers."}
        </p>
      </section>

      {/* Brand statement */}
      <section className="bg-[#154415] px-6 py-20 text-center text-[#FAF9F6] md:py-28">
        <p className="mx-auto max-w-4xl font-serif text-3xl leading-relaxed md:text-5xl">
          {isArabic
            ? "الجمال في التفاصيل، والأناقة في البساطة."
            : "Beauty lives in the details. Elegance lives in simplicity."}
        </p>
        <p className="mt-6 text-xs tracking-[0.3em] text-[#D5BD91]">
          NAAF GLAMORIA
        </p>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A17D45]">
            {isArabic ? "ما نؤمن به" : "WHAT WE BELIEVE IN"}
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-4xl">
            {isArabic ? "ما يميزنا" : "What Defines Us"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
          {values.map((value) => (
            <article
              key={value.number}
              className="border-t border-[#DED8CC] px-5 py-10 md:px-10 md:py-14"
            >
              <span className="text-sm tracking-[0.2em] text-[#A17D45]">
                {value.number}
              </span>

              <h3 className="mt-6 font-serif text-2xl md:text-3xl">
                {value.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-8 text-[#77776F]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[#E6E0D5] px-6 py-20 text-center">
        <h2 className="font-serif text-3xl md:text-4xl">
          {isArabic ? "اكتشفي أناقتك" : "Discover Your Elegance"}
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#77776F]">
          {isArabic
            ? "اكتشفي مجموعتنا المختارة من المجوهرات."
            : "Explore our carefully selected jewellery collection."}
        </p>

        <Link
          href={`/${locale}/products`}
          className="mt-8 inline-flex border border-[#154415] px-9 py-4 text-xs uppercase tracking-[0.2em] transition hover:bg-[#154415] hover:text-white"
        >
          {isArabic ? "تسوقي الآن" : "Explore Shop"}
        </Link>
      </section>
    </main>
  );
}