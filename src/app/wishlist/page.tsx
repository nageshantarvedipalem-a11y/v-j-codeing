import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { WishlistView } from "./WishlistView";

export const metadata: Metadata = { title: "Your wishlist" };

export default function WishlistPage() {
  return (
    <>
      <PageHead
        crumb={[{ label: "Wishlist", href: "/wishlist" }]}
        eyebrow="Saved for later"
        title="Your"
        accent="wishlist"
        note="Kept on this device. Bring the list to the store and we will pull every piece out for you."
      />
      <WishlistView />
    </>
  );
}
