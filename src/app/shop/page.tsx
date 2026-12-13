import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { ShopGrid } from "@/components/ShopGrid";
import { PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop all",
  description: `All ${PRODUCTS.length} pieces — goldsheet, 916 hallmark and silver.`,
};

export default function ShopPage() {
  return (
    <>
      <PageHead
        crumb={[{ label: "Shop", href: "/shop" }]}
        eyebrow="The full collection"
        title="Every piece we"
        accent="make."
        note={`All ${PRODUCTS.length} pieces, from a ₹1,854 silver stud to a full bridal haram. Filter by category, metal or occasion.`}
      />
      <ShopGrid />
    </>
  );
}
