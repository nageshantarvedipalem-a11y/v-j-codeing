import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { ShopGrid } from "@/components/ShopGrid";
import { GROUPS, inGroup } from "@/lib/catalog";

/* every page is prerendered; anything not in the catalogue is a 404 (needed for static export) */
export const dynamicParams = false;

export function generateStaticParams() {
  return GROUPS.map((g) => ({ group: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string }>;
}): Promise<Metadata> {
  const { group } = await params;
  const g = GROUPS.find((x) => x.slug === group);
  return { title: g?.label ?? "Collection" };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group } = await params;
  const g = GROUPS.find((x) => x.slug === group);
  if (!g) notFound();

  const items = inGroup(group);
  const cheapest = items.length ? Math.min(...items.map((p) => p.price)) : 0;

  return (
    <>
      <PageHead
        crumb={[
          { label: "Shop", href: "/shop" },
          { label: g.label, href: `/collection/${g.slug}` },
        ]}
        eyebrow="Collection"
        title={g.label.split(" ")[0]}
        accent={g.label.split(" ").slice(1).join(" ")}
        note={`${items.length} ${items.length === 1 ? "piece" : "pieces"}${
          cheapest ? `, starting at ₹${cheapest.toLocaleString("en-IN")}` : ""
        }. Every one is finished and checked by hand before it is boxed.`}
      />
      <ShopGrid lockGroup={group} />
    </>
  );
}
