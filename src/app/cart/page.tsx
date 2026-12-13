import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Your bag" };

export default function CartPage() {
  return (
    <>
      <PageHead
        crumb={[{ label: "Bag", href: "/cart" }]}
        eyebrow="Checkout"
        title="Your"
        accent="bag"
        note="Review everything, add a note, then confirm with the store. Nothing is charged on this page."
      />
      <CartView />
    </>
  );
}
