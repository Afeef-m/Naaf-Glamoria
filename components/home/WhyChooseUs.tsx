
import {
  Gem,
  MessageCircle,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Gem,
    title: {
      en: "Curated Collections",
      ar: "مجموعات مختارة",
    },
    description: {
      en: "Explore thoughtfully selected jewellery collections for your style.",
      ar: "اكتشفي مجموعات مجوهرات مختارة بعناية تناسب أسلوبك.",
    },
  },
  {
    icon: MessageCircle,
    title: {
      en: "Personal Assistance",
      ar: "مساعدة شخصية",
    },
    description: {
      en: "Get personal assistance with your product enquiries through WhatsApp.",
      ar: "احصلي على المساعدة والإجابة عن استفساراتك عبر واتساب.",
    },
  },
  {
    icon: Heart,
    title: {
      en: "Made for Moments",
      ar: "للحظات المميزة",
    },
    description: {
      en: "Discover jewellery to complement the moments that matter to you.",
      ar: "اكتشفي مجوهرات تضيف جمالًا إلى لحظاتك المميزة.",
    },
  },
];

export default function WhyChooseUs({
  locale,
}: {
  locale: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-white px-5 py-16 sm:px-8 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-4 text-xs tracking-[0.3em] text-[#A17D45]">
            THE NAAF EXPERIENCE
          </p>

          <h2 className="font-serif text-3xl text-[#154415] sm:text-4xl">
            {isArabic ? "لماذا ناعف غلوريا؟" : "Why Naaf Glamoria?"}
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#77776F]">
            {isArabic
              ? "اكتشفي تجربة تسوق تجمع بين الأناقة والاهتمام الشخصي."
              : "Discover a jewellery experience shaped around elegance and personal attention."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title.en}
                className="flex flex-col items-center px-5 text-center"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF9F6]">
                  <Icon
                    size={25}
                    strokeWidth={1.3}
                    className="text-[#A17D45]"
                  />
                </div>

                <h3 className="font-serif text-xl text-[#154415]">
                  {feature.title[locale]}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-7 text-[#77776F]">
                  {feature.description[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
