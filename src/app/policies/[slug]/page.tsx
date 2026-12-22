import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { POLICY_PAGES, policyBySlug } from "@/lib/policies";

/* every page is prerendered; anything not in the catalogue is a 404 (needed for static export) */
export const dynamicParams = false;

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
        eyebrow={policy.eyebrow ?? "The small print, in plain words"}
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
            {policy.meta && (
              <dl className="mb-10 grid gap-x-6 gap-y-2 rounded-3xl border border-ink/10 bg-ivory p-6 text-[0.92rem] sm:grid-cols-2">
                {policy.meta.map((m) => (
                  <div key={m.k} className="flex justify-between gap-3 sm:block">
                    <dt className="eyebrow text-ink-soft">{m.k}</dt>
                    <dd className="font-medium">{m.v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {policy.welcome && (
              <section className="mb-10">
                <h2 className="display text-[1.5rem]">Welcome to Viswa Designers</h2>
                {policy.welcome.map((para) => (
                  <p key={para.slice(0, 24)} className="mt-3 leading-relaxed text-ink-soft">{para}</p>
                ))}
              </section>
            )}
            {policy.sections.map((s) => (
              <section key={s.h} id={s.h.match(/^\d+/)?.[0] ? `section-${s.h.match(/^\d+/)?.[0]}` : undefined} className="mb-10 scroll-mt-28">
                <h2 className="display text-[1.5rem]">{s.h}</h2>
                <PolicyParagraphs paras={s.p} />
              </section>
            ))}
            {policy.closing && (
              <section className="mb-10 border-t border-ink/10 pt-8">
                {policy.closing.map((para) => (
                  <p key={para.slice(0, 24)} className="mt-3 leading-relaxed text-ink-soft">{para}</p>
                ))}
              </section>
            )}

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

/* "• " lines become a bullet list; "4.1. …" lines become a small heading. */
function PolicyParagraphs({ paras }: { paras: string[] }) {
  const blocks: (string | string[])[] = [];
  for (const para of paras) {
    if (para.startsWith("• ")) {
      const last = blocks[blocks.length - 1];
      if (Array.isArray(last)) last.push(para.slice(2));
      else blocks.push([para.slice(2)]);
    } else blocks.push(para);
  }
  return (
    <>
      {blocks.map((b, i) =>
        Array.isArray(b) ? (
          <ul key={i} className="mt-3 grid list-disc gap-1.5 pl-5 leading-relaxed text-ink-soft">
            {b.map((li) => (
              <li key={li.slice(0, 24)}>{li}</li>
            ))}
          </ul>
        ) : /^\d+\.\d+\.\s/.test(b) ? (
          <h3 key={i} className="mt-6 font-semibold text-ink">{b}</h3>
        ) : (
          <p key={i} className="mt-3 leading-relaxed text-ink-soft">{b}</p>
        ),
      )}
    </>
  );
}
