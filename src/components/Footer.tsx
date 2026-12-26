import Link from "next/link";
import { BRAND, POLICIES } from "@/lib/site";
import { GROUPS } from "@/lib/catalog";
import { Logo } from "./Logo";
import { Arrow, Instagram, Whatsapp, Youtube } from "./Icons";

/* resolved when the module loads (build time) so prerendering stays static */
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-peacock-950 pt-20 text-gold-100/70">
      {/* oversized watermark wordmark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-8 left-1/2 w-full -translate-x-1/2 text-center display text-[18vw] leading-none text-gold-400/[0.055]"
      >
        VISWA
      </span>

      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-6 pb-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-[34ch] text-[0.95rem] leading-relaxed">{BRAND.blurb}</p>
          <div className="mt-6 flex gap-2">
            <Social href={BRAND.instagram} label="Instagram">
              <Instagram />
            </Social>
            <Social href={BRAND.youtube} label="YouTube">
              <Youtube />
            </Social>
            <Social href={`https://wa.me/${BRAND.phone.replace(/\D/g, "")}`} label="WhatsApp">
              <Whatsapp />
            </Social>
          </div>
        </div>

        <Col title="Shop">
          <FLink href="/shop">Shop all</FLink>
          <FLink href="/offers">Offers</FLink>
          {GROUPS.slice(0, 6).map((g) => (
            <FLink key={g.slug} href={`/collection/${g.slug}`}>
              {g.label}
            </FLink>
          ))}
        </Col>

        <Col title="The house">
          <FLink href="/about">Our story</FLink>
          <FLink href="/contact">Visit the store</FLink>
          <FLink href="/bridal">Bridal vault</FLink>
          <FLink href="/#the-making">How it is made</FLink>
          {POLICIES.map((p) => (
            <FLink key={p.slug} href={`/policies/${p.slug}`}>
              {p.title}
            </FLink>
          ))}
        </Col>

        <div>
          <h3 className="eyebrow mb-5 text-gold-300">Come and see it</h3>
          <p className="text-[0.95rem] leading-relaxed">{BRAND.city}</p>
          <a
            href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
            className="mt-2 block text-[0.95rem] transition-colors hover:text-gold-200"
          >
            {BRAND.phone}
          </a>
          <a
            href={`mailto:${BRAND.email}`}
            className="block text-[0.95rem] transition-colors hover:text-gold-200"
          >
            {BRAND.email}
          </a>
          <Link href="/contact" className="btn btn-gold mt-6">
            Book an appointment
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-2 border-t border-gold-400/15 px-6 py-7 text-[0.82rem] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {YEAR} {BRAND.full}. All rights reserved.
        </p>
        <p className="text-gold-100/45">
          Goldsheet jewellery · 24K gold sheet over a copper base · Not sold as solid gold.
        </p>
      </div>
    </footer>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-5 text-gold-300">{title}</h3>
      <ul className="grid gap-2.5">{children}</ul>
    </div>
  );
}

function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-[0.95rem] transition-colors duration-300 hover:text-gold-200"
      >
        {children}
      </Link>
    </li>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/25 text-gold-200 transition-all duration-300 hover:border-gold-400 hover:bg-peacock-800"
    >
      {children}
    </a>
  );
}
