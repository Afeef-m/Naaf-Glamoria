"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Search, Heart, Menu, X, Globe } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar({
  dict,
  locale,
}: {
  dict: Record<string, string>;
  locale: "en" | "ar";
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const updateWishlistCount = () => {
      try {
        const saved: unknown = JSON.parse(
          localStorage.getItem("naaf-wishlist") || "[]",
        );

        setWishlistCount(Array.isArray(saved) ? saved.length : 0);
      } catch {
        setWishlistCount(0);
      }
    };

    updateWishlistCount();

    window.addEventListener("storage", updateWishlistCount);
    window.addEventListener("naaf-wishlist-updated", updateWishlistCount);

    return () => {
      window.removeEventListener("storage", updateWishlistCount);
      window.removeEventListener("naaf-wishlist-updated", updateWishlistCount);
    };
  }, []);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    router.push(`/${locale}/products?search=${encodeURIComponent(query)}`);

    setIsSearchOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 w-full text-[#154415] bg-white">
      <div className="hidden md:flex flex-col w-full">
        <div className="relative flex justify-center items-center py-4 border-b border-[#154415]">
          <ul className="flex gap-x-8 text-xs font-medium font-montserrat tracking-widest">
            <li>
              <Link
                href={`/${locale}/products`}
                className="hover:text-[#154415] transition-colors"
              >
                {dict.shop}
              </Link>
            </li>

            <li>
              <Link
                href={`/${locale}/collections`}
                className="hover:text-[#154415] transition-colors"
              >
                {dict.collections}
              </Link>
            </li>

            <li>
              <Link
                href={`/${locale}/our-values`}
                className="hover:text-[#154415] transition-colors"
              >
                {dict.values}
              </Link>
            </li>

            <li>
              <Link
                href={`/${locale}/about`}
                className="hover:text-[#154415] transition-colors"
              >
                {dict.about}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/contact`}
                className="hover:text-[#154415] transition-colors"
              >
                {dict.contact}
              </Link>
            </li>
          </ul>

          {/* Language Selector (Desktop) */}
          <div className="absolute right-12 flex items-center gap-x-1 text-xs font-medium font-montserrat">
            <Globe className="w-3 h-3 mr-1" />

            <Link
              href="/en"
              className={
                locale === "en"
                  ? "font-bold underline"
                  : "text-gray-500 hover:text-[#154415]"
              }
            >
              EN
            </Link>

            <span className="text-gray-400">|</span>

            <Link
              href="/ar"
              className={
                locale === "ar"
                  ? "font-bold underline"
                  : "text-gray-500 hover:text-[#154415]"
              }
            >
              AR
            </Link>
          </div>
        </div>

        {/* Bottom Row: Search, Logo, Icons */}
        <div className="flex justify-between items-center px-12 py-10">
          {/* Left: Search */}
          <div className="flex items-center gap-x-2 relative">
            {!isSearchOpen ? (
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-x-2 hover:text-[#154415] transition-colors"
              >
                <Search className="w-4 h-4" />
                <span className="text-xs font-medium font-montserrat tracking-widest">
                  {dict.search}
                </span>
              </button>
            ) : (
              <form
                onSubmit={handleSearch}
                className="flex items-center gap-x-2 border-b border-[#154415]"
              >
                <Search className="w-4 h-4 text-[#154415]" />

                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={dict.search}
                  className="w-48 outline-none text-xs font-montserrat bg-transparent py-2"
                />

                <button type="submit" aria-label="Search products">
                  <span className="text-xs">Go</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                  }}
                  aria-label="Close search"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </form>
            )}
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Image
              src="/svgs/naaflogo.svg"
              alt="Naaf Glamoria Logo"
              width={160}
              height={60}
              className="object-contain"
            />
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-x-6">
            <Link
              href={`/${locale}/wishlist`}
              aria-label={`Wishlist, ${wishlistCount} saved products`}
              className="relative transition-colors hover:text-[#A17D45]"
            >
              <Heart className="h-5 w-5" />

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#154415] px-1 text-[9px] text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE HEADER */}
      <div className="relative flex md:hidden items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
        {/* Left: Hamburger */}
        <button
          type="button"
          onClick={() => {
            setIsMenuOpen(true);
            setIsSearchOpen(false);
          }}
          aria-label="Open menu"
          className="z-10 text-[#154415]"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Center: Logo */}
        <Link
          href={`/${locale}`}
          aria-label="Naaf Glamoria home"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <Image
            src="/svgs/naaflogo.svg"
            alt="Naaf Glamoria Logo"
            width={100}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Right: Search + Wishlist */}
        <div className="z-10 flex items-center gap-5">
          <button
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search products"
            className="text-[#154415]"
          >
            {isSearchOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Search className="w-5 h-5" />
            )}
          </button>

          <Link
            href={`/${locale}/wishlist`}
            aria-label={`Wishlist, ${wishlistCount} saved products`}
            className="relative text-[#154415]"
          >
            <Heart className="w-5 h-5" />

            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#154415] px-1 text-[9px] text-white">
                {wishlistCount}
              </span>
            )}
          </Link>
        </div>
      </div>
      {/* MOBILE SEARCH PANEL */}
      {isSearchOpen && (
        <div className="absolute left-0 right-0 top-full z-50 border-t border-gray-100 bg-white px-5 py-4 shadow-md md:hidden">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-3 border-b border-[#154415] pb-3"
          >
            <Search className="h-5 w-5 shrink-0 text-[#154415]" />

            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={
                locale === "ar" ? "ابحثي عن المنتجات..." : "Search jewellery..."
              }
              className="w-full bg-transparent text-sm text-[#154415] outline-none"
            />

            <button
              type="submit"
              className="shrink-0 text-xs font-semibold tracking-wider text-[#154415]"
            >
              {locale === "ar" ? "بحث" : "SEARCH"}
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* 2. Side Menu (Restricted width to 75%) */}
          <div className="fixed top-0 left-0 bottom-0 z-50 w-[60%] sm:w-[60%] bg-white flex flex-col p-6 shadow-2xl animate-in slide-in-from-left duration-300">
            {/* Header with Close Button */}
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-medium font-montserrat text-[#154415]">
                {dict.menu}
              </span>
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8 text-[#154415]" />
              </button>
            </div>

            {/* Navigation Links */}
            <ul className="flex flex-col space-y-6 text-lg font-medium font-montserrat  text-[#154415]">
              <li>
                <Link
                  href={`/${locale}/products`}
                  className="block hover:text-gray-600 transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {dict.shop}
                </Link>
              </li>

              <li>
                <Link
                  href={`/${locale}/collections`}
                  className="block hover:text-gray-600 transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {dict.collections}
                </Link>
              </li>

              <li>
                <Link
                  href={`/${locale}/our-values`}
                  className="block hover:text-gray-600 transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {dict.values}
                </Link>
              </li>

              <li>
                <Link
                  href={`/${locale}/about`}
                  className="block hover:text-gray-600 transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {dict.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="block hover:text-gray-600 transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {dict.contact}
                </Link>
              </li>
            </ul>

            {/* Secondary Actions (Mobile Menu) */}
            <div className="mt-auto flex flex-col gap-6 border-t border-gray-100 pt-8">
              {/* Wishlist */}
              <Link
                href={`/${locale}/wishlist`}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 text-[#154415] transition-colors hover:text-[#A17D45]"
              >
                <Heart className="h-5 w-5" />

                <span className="text-sm font-medium font-montserrat tracking-widest">
                  {dict.wishlist} ({wishlistCount})
                </span>
              </Link>

              {/* Language Selector */}
              <div className="flex items-center gap-3 text-[#154415]">
                <Globe className="h-5 w-5" />

                <div className="flex items-center gap-4 text-sm font-montserrat">
                  <Link
                    href="/en"
                    onClick={() => setIsMenuOpen(false)}
                    className={
                      locale === "en"
                        ? "font-bold underline"
                        : "text-gray-500 hover:text-[#154415]"
                    }
                  >
                    English
                  </Link>

                  <Link
                    href="/ar"
                    onClick={() => setIsMenuOpen(false)}
                    className={
                      locale === "ar"
                        ? "font-bold underline"
                        : "text-gray-500 hover:text-[#154415]"
                    }
                  >
                    العربية
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
