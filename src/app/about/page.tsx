import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { STORY, PILLARS, TESTIMONIALS, BRAND } from "@/lib/site";
import { PRODUCTS } from "@/lib/catalog";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our story",
  description: STORY.title,
};

const shots = PRODUCTS.filter((p) => p.bestSeller).slice(0, 6);

export default function AboutPage() {
  return (
    <>
      <PageHead
        crumb={[{ label: "About", href: "/about" }]}
        eyebrow={STORY.eyebrow}
        title="The story behind"
        accent="Viswa Designers"
        note="A BSc Chemistry graduate, two small children, and one stubborn idea: gold that looks like gold without the weight or the price."
      />

      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            {STORY.paras.map((p) => (
              <p key={p.slice(0, 20)} className="mb-5 text-[1.06rem] leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <p className="mt-8 border-l-2 border-gold-500 pl-5 text-[1.1rem] italic leading-relaxed">
              “When your idea is unique and your intention is pure, people will stand with you.”
            </p>
            <p className="mt-4 eyebrow text-ink-soft">{STORY.sign}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">
                See the collection
                <span className="btn-chip">
                  <Arrow />
                </span>
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Visit the store
                <span className="btn-chip">
                  <Arrow />
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {shots.slice(0, 4).map((p, i) => (
              <div
                key={p.slug}
                className={`relative overflow-hidden rounded-2xl bg-ivory-200 ${
                  i % 3 === 0 ? "aspect-[4/5]" : "aspect-square"
                } ${i === 1 || i === 3 ? "mt-8" : ""}`}
              >
                <Image src={p.images[0]} alt={p.name} fill sizes="320px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-peacock-900 px-6 py-20 text-gold-100">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center">
            <div>
              <p className="display text-[clamp(3.4rem,8vw,6rem)] leading-none text-white">
                {BRAND.customers}
              </p>
              <p className="eyebrow mt-3 text-gold-300">Happy customers</p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <li key={p.title} className="rounded-2xl border border-gold-400/18 p-5">
                  <h3 className="font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-gold-100/60">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-6 py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="display mb-10 text-[clamp(1.9rem,4.4vw,3rem)]">
            What they <span className="grad-brand">said after</span>
          </h2>
          <ul className="grid gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <li key={t.name} className="flex flex-col rounded-3xl border border-ink/8 bg-white p-7">
                <p className="flex-1 text-[1.02rem] leading-relaxed">{t.quote}</p>
                <p className="mt-6 border-t border-ink/8 pt-4 font-semibold">
                  {t.name}
                  <span className="ml-2 font-normal text-ink-soft">{t.place}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
