import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, bridalPieces } from "@/lib/catalog";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "The Bridal Vault",
  description: "Heirloom sets for the muhurtham and every vow after.",
};

const CHECKLIST = [
  { t: "Haram or long chain", b: "The full-length piece that sits over the blouse." },
  { t: "Short necklace", b: "Nakshi or kundan, worn above the haram." },
  { t: "Buttalu / jhumkas", b: "Weighted to sit without pulling the ear." },
  { t: "Surya chandra", b: "For the plait, pinned on the morning of." },
  { t: "Vanki or armlet", b: "Worn on the upper arm, usually on one side." },
  { t: "Black beads", b: "Strung and blessed after the ceremony." },
];

export default function BridalPage() {
  const picks = [
    ...bridalPieces,
    ...PRODUCTS.filter((p) => !p.bridal && p.bestSeller).sort((a, b) => b.price - a.price),
  ].slice(0, 16);

  return (
    <>
      <PageHead
        crumb={[{ label: "Bridal", href: "/bridal" }]}
        eyebrow="For the muhurtham and every vow after"
        title="The Bridal"
        accent="Vault"
        note="A full bridal set, built piece by piece with you, over one appointment. Bring a photograph or your mother's old set — we will draw from it."
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 grid gap-8 rounded-3xl bg-ivory p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="display text-[clamp(1.7rem,3.4vw,2.4rem)]">
                What a full set <span className="grad-brand">usually holds</span>
              </h2>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {CHECKLIST.map((c, i) => (
                  <li key={c.t} className="flex gap-3">
                    <span className="display text-[1.1rem] text-gold-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-medium">{c.t}</span>
                      <span className="block text-[0.88rem] leading-relaxed text-ink-soft">
                        {c.b}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Book a bridal appointment
              <span className="btn-chip">
                <Arrow />
              </span>
            </Link>
          </div>

          <h2 className="display mb-8 text-[clamp(1.8rem,4vw,2.8rem)]">
            Pieces brides <span className="grad-brand">keep choosing</span>
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {picks.map((p, i) => (
              <ProductCard key={p.slug} p={p} priority={i < 4} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
