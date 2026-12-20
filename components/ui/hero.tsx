
"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Hero({
  dict,
  locale,
}: {
  dict: Record<string, string>;
  locale: "en" | "ar";
}) {
  const isArabic = locale === "ar";

  const whatsappNumber = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""
  ).replace(/\D/g, "");

  const whatsappMessage = isArabic
    ? "مرحباً، أود معرفة المزيد عن مجموعة ناعف غلوريا."
    : "Hello Naaf Glamoria, I would love to know more about your jewellery collection.";

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : `/${locale}/contact`;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-[85svh] w-full overflow-hidden bg-[#F5F0E7] font-librecaslon text-[#154415] lg:min-h-screen"
    >
      {/* Desktop background */}
      <div className="absolute inset-0 hidden lg:block">
        <Image
          src={
            isArabic
              ? "/images/homePageImages/dESKTOPArabic.png"
              : "/images/homePageImages/dESKTOP2.png"
          }
          alt="Naaf Glamoria jewellery collection"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Mobile background */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src="/images/homePageImages/mobile.jpeg"
          alt="Naaf Glamoria jewellery collection"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[75svh] items-center justify-center px-5 py-12 text-center lg:min-h-screen lg:justify-end lg:px-16 lg:py-24 xl:px-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-xl space-y-4 pt-8 sm:space-y-6 lg:pt-14"
        >
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-[0.35em] sm:text-sm"
          >
            {isArabic ? "أناقة خالدة" : "TIMELESS ELEGANCE"}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {isArabic
              ? "اكتشفي جمالك"
              : "Jewellery That Tells Your Story"}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-md text-sm leading-7 sm:text-base lg:text-lg"
          >
            {isArabic
              ? "اكتشفي مجموعة من القطع الأنيقة التي تضيف لمسة من الجمال إلى كل لحظة."
              : "Discover elegant pieces designed to make every moment feel special."}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row"
          >
            <Link
              href={`/${locale}/products`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#154415] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#245C24]"
            >
              {isArabic ? "تسوقي الآن" : "Explore Collection"}
              <ArrowRight
                className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${
                  isArabic ? "rotate-180" : ""
                }`}
              />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#154415] px-8 py-4 text-sm font-medium transition hover:bg-[#154415] hover:text-white"
            >
              <MessageCircle size={17} />
              {isArabic ? "تواصلي معنا" : "Contact Us"}
            </a>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="pt-5 text-xs tracking-[0.2em]"
          >
            NAAF GLAMORIA
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
