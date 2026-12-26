"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/Icons";

/* Banners are uploaded in the ERP (Offer banners) and read live, so a new offer
   or an ended one shows here without rebuilding the site. */
const API = process.env.NEXT_PUBLIC_ERP_API ?? "https://crm.viswajewels.com/api";

type Offer = {
  id: number;
  title: string;
  note: string;
  image: string;
  mobileImage: string;
  link: string;
  button: string;
  endsOn: string | null;
};

const day = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long" });

export function OfferBanners() {
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${API}/site/offers`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((d: { offers: Offer[] }) => setOffers(d.offers))
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true);
      });
    return () => ctrl.abort();
  }, []);

  return (
    <section className="bg-white px-4 py-10 sm:px-6 sm:py-16" aria-busy={!offers && !failed}>
      <div className="mx-auto grid max-w-[1400px] gap-12 sm:gap-16">
        {failed || offers?.length === 0 ? (
          <div className="rounded-3xl bg-ivory px-6 py-16 text-center">
            <h2 className="display text-[clamp(1.6rem,3.4vw,2.4rem)]">
              {failed ? "Offers could not be loaded" : "No offers running right now"}
            </h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-ink-soft">
              {failed
                ? "Please refresh the page in a moment. The full collection is open as usual."
                : "The next festive offer will appear here. The full collection is open as usual."}
            </p>
            <Link href="/shop" className="btn btn-primary mt-8">
              Shop all
              <span className="btn-chip">
                <Arrow />
              </span>
            </Link>
          </div>
        ) : !offers ? (
          <div className="aspect-[4/5] animate-pulse rounded-3xl bg-ivory-200 sm:aspect-[8/3]">
            <span className="sr-only">Loading offers</span>
          </div>
        ) : (
          offers.map((o, i) => <Banner key={o.id} o={o} first={i === 0} />)
        )}
      </div>
    </section>
  );
}

function Banner({ o, first }: { o: Offer; first: boolean }) {
  const art = (
    <picture>
      {o.mobileImage && <source media="(max-width: 639px)" srcSet={o.mobileImage} />}
      {/* The whole image is shown, never cropped: the offer's wording is part of it. */}
      <img
        src={o.image}
        alt={o.title}
        loading={first ? "eager" : "lazy"}
        className="block h-auto w-full rounded-2xl sm:rounded-3xl"
      />
    </picture>
  );

  return (
    <article>
      {o.link ? (
        <Go href={o.link} className="block">
          {art}
        </Go>
      ) : (
        art
      )}
      <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="display break-words text-[clamp(1.5rem,3vw,2.2rem)]">{o.title}</h2>
          {o.note && <p className="mt-2 max-w-[64ch] leading-relaxed text-ink-soft">{o.note}</p>}
          {o.endsOn && (
            <p className="mt-2 text-[0.92rem] font-semibold text-kempu-700">Until {day(o.endsOn)}</p>
          )}
        </div>
        {o.link && o.button && (
          <Go href={o.link} className="btn btn-primary w-fit shrink-0">
            {o.button}
            <span className="btn-chip">
              <Arrow />
            </span>
          </Go>
        )}
      </div>
    </article>
  );
}

function Go({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
