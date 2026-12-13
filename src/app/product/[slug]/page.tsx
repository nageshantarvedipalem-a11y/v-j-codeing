import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { ProductDetail } from "@/components/ProductDetail";
import { PRODUCTS, bySlug, inGroup } from "@/lib/catalog";

/* Every page of this route is prerendered from the in-memory catalogue, and all of
   its content depends on the slug, so there is no shared shell to show first. */
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.name,
    description: p.craft,
    openGraph: { title: p.name, description: p.craft, images: [p.images[0]] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  const related = inGroup(p.group)
    .filter((r) => r.slug !== p.slug)
    .slice(0, 4);
  const fill = PRODUCTS.filter(
    (r) => r.slug !== p.slug && !related.some((x) => x.slug === r.slug) && r.bestSeller,
  ).slice(0, 4 - related.length);

  return (
    <>
      <PageHead
        crumb={[
          { label: "Shop", href: "/shop" },
          { label: p.groupLabel, href: `/collection/${p.group}` },
        ]}
        eyebrow={p.metal}
        title={p.name}
      />
      <ProductDetail p={p} related={[...related, ...fill]} />
    </>
  );
}
