import WishlistClient from "@/components/wishlist/WishlistClient";

export default async function WishlistPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const finalLocale = locale === "ar" ? "ar" : "en";

  return <WishlistClient locale={finalLocale} />;
}
