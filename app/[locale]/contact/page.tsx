import { Instagram, MessageCircle } from "lucide-react";
import Link from "next/link";

const WHATSAPP_NUMBER = "+91 97460 72294"; 
const INSTAGRAM_URL = "https://www.instagram.com/naaf.glamoria?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw=="; 

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale === "ar";

  const whatsappMessage = isArabic
    ? "مرحباً، أود الاستفسار عن منتجات ناعف غلاموريا."
    : "Hello, I would like to enquire about Naaf Glamoria products.";

  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`
    : "";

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
          {isArabic ? "تواصلي معنا" : "Get In Touch"}
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#77776F] md:text-base">
          {isArabic
            ? "يسعدنا التواصل معكِ. إذا كان لديكِ سؤال أو استفسار حول منتجاتنا، نحن هنا لمساعدتكِ."
            : "We would love to hear from you. Whether you have a question or need help choosing a piece, we're here to help."}
        </p>
      </section>

      {/* Contact information */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {/* WhatsApp */}
          <article className="border border-[#E6E0D5] bg-white px-7 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9EDE5] text-2xl">
              <MessageCircle
                size={26}
                strokeWidth={1.5}
                className="text-[#154415]"
              />
            </div>

            <h2 className="mt-6 font-serif text-2xl">WhatsApp</h2>

            <p className="mt-3 text-sm leading-7 text-[#77776F]">
              {isArabic
                ? "تواصلي معنا للاستفسارات حول المنتجات والطلبات."
                : "Contact us for product and order enquiries."}
            </p>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-block border border-[#154415] px-6 py-3 text-xs uppercase tracking-widest transition hover:bg-[#154415] hover:text-white"
              >
                {isArabic ? "راسلينا" : "Message Us"}
              </a>
            ) : (
              <p className="mt-7 text-xs text-[#A17D45]">
                Add your WhatsApp number
              </p>
            )}
          </article>

          {/* Instagram */}
          <article className="border border-[#E6E0D5] bg-white px-7 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9EDE5] text-2xl">
              <Instagram
                size={26}
                strokeWidth={1.5}
                className="text-[#154415]"
              />
            </div>

            <h2 className="mt-6 font-serif text-2xl">Instagram</h2>

            <p className="mt-3 text-sm leading-7 text-[#77776F]">
              {isArabic
                ? "تابعينا لاكتشاف أحدث إطلالات ومجموعات ناعف غلاموريا."
                : "Follow us for the latest looks, updates and jewellery collections."}
            </p>

            {INSTAGRAM_URL ? (
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-block border border-[#154415] px-6 py-3 text-xs uppercase tracking-widest transition hover:bg-[#154415] hover:text-white"
              >
                {isArabic ? "تابعينا" : "Follow Us"}
              </a>
            ) : (
              <p className="mt-7 text-xs text-[#A17D45]">
                Add your Instagram URL
              </p>
            )}
          </article>
        </div>
      </section>

      {/* Enquiry section */}
      <section className="bg-[#154415] px-6 py-20 text-center text-[#FAF9F6] md:py-28">
        <p className="mb-5 text-xs tracking-[0.3em] text-[#D5BD91]">
          NAAF GLAMORIA
        </p>

        <h2 className="font-serif text-3xl md:text-5xl">
          {isArabic ? "نحن هنا لمساعدتكِ" : "We're Here to Help"}
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#E0E5DB]">
          {isArabic
            ? "لديكِ سؤال حول قطعة معينة؟ تواصلي معنا وسيسعدنا مساعدتكِ."
            : "Have a question about a particular piece? Get in touch and we'll be happy to assist."}
        </p>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block border border-[#D5BD91] px-9 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#D5BD91] hover:text-[#154415]"
          >
            {isArabic ? "ابدئي المحادثة" : "Start a Conversation"}
          </a>
        )}
      </section>

      {/* Back to shop */}
      <section className="px-6 py-16 text-center">
        <h2 className="font-serif text-2xl md:text-3xl">
          {isArabic ? "اكتشفي مجموعتنا" : "Explore Our Collection"}
        </h2>

        <Link
          href={`/${locale}/products`}
          className="mt-7 inline-block bg-[#154415] px-9 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#A17D45]"
        >
          {isArabic ? "تسوقي الآن" : "Shop Now"}
        </Link>
      </section>
    </main>
  );
}
