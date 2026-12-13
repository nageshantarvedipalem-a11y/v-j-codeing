import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { POLICY_PAGES, policyBySlug } from "@/lib/policies";

/* Every page of this route is prerendered from the in-memory catalogue, and all of
   its content depends on the slug, so there is no shared shell to show first. */
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return POLICY_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = policyBySlug(slug);
  return { title: p?.title ?? "Not found", description: p?.intro };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = policyBySlug(slug);
  if (!policy) notFound();

  return (
    <>
      <PageHead
        crumb={[{ label: policy.title, href: `/policies/${policy.slug}` }]}
        eyebrow="The small print, in plain words"
        title={policy.title}
        note={policy.intro}
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="eyebrow mb-4 text-ink-soft">All policies</h2>
            <ul className="grid gap-1">
              {POLICY_PAGES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/policies/${p.slug}`}
                    aria-current={p.slug === policy.slug ? "page" : undefined}
                    className={`block rounded-xl px-3.5 py-2.5 text-[0.92rem] transition-colors ${
                      p.slug === policy.slug
                        ? "bg-peacock-600 font-medium text-gold-200"
                        : "text-ink-soft hover:bg-ivory"
                    }`}
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-[70ch]">
            {policy.sections.map((s) => (
              <section key={s.h} className="mb-10">
                <h2 className="display text-[1.5rem]">{s.h}</h2>
                {s.p.map((para) => (
                  <p key={para.slice(0, 24)} className="mt-3 leading-relaxed text-ink-soft">
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <div className="rounded-3xl bg-ivory p-7">
              <h2 className="display text-[1.4rem]">Still not sure?</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Message the store and ask. We would rather answer than have you guess.
              </p>
              <Link href="/contact" className="btn btn-primary mt-5">
                Contact us
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
