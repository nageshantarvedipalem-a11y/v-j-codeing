import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { OfferBanners } from "./OfferBanners";

export const metadata: Metadata = {
  title: "Offers",
  description: "Festive and seasonal offers running now at Viswa Designers.",
};

export default function OffersPage() {
  return (
    <>
      <PageHead
        crumb={[{ label: "Offers", href: "/offers" }]}
        eyebrow="Season by season"
        title="Festive"
        accent="Offers"
      />
      <OfferBanners />
    </>
  );
}
