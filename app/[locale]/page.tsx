import Hero from "@/components/ui/hero";
import ProductGrid from "@/components/product/ProductGrid";
import ShopByCategory from "@/components/home/ShopByCategory";
import { getDictionary } from "@/lib/i18n";
import { getProductsServer } from "@/lib/api/product";
import OurStory from "@/components/home/OurStory";
import WhyChooseUs from "@/components/home/WhyChooseUs";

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

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const finalLocale = locale === "ar" ? "ar" : "en";

  const dict = getDictionary(finalLocale);

  const [productData, categoryRes] = await Promise.all([
    getProductsServer("?page=1&limit=8&sort=createdAt&order=desc"),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
      next: { revalidate: 60 },
    }),
  ]);

  if (!categoryRes.ok) {
    throw new Error("Failed to fetch categories");
  }

  const categoryData: CategoryResponse = await categoryRes.json();

  return (
    <>
      <Hero dict={dict} locale={finalLocale} />

      <ShopByCategory
        categories={categoryData.categories ?? []}
        locale={finalLocale}
      />

      <ProductGrid products={productData.products} locale={finalLocale} />
      <OurStory locale={finalLocale} />
      <WhyChooseUs locale={finalLocale} />
    </>
  );
}
