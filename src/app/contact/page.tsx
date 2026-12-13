import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { ContactForm } from "./ContactForm";
import { BRAND } from "@/lib/site";
import { Instagram, Whatsapp, Youtube } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Visit the store",
  description: `Viswa Designers, ${BRAND.city}.`,
};

const HOURS = [
  ["Monday – Saturday", "10:00 — 20:30"],
  ["Sunday", "11:00 — 18:00"],
  ["Festival days", "By appointment"],
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        crumb={[{ label: "Contact", href: "/contact" }]}
        eyebrow="Come and see it"
        title="Visit the"
        accent="store"
        note="Gold is worth seeing in person. Walk in, or send a message first and we will keep the pieces aside for you."
      />

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div>
            <h2 className="display text-[clamp(1.8rem,4vw,2.6rem)]">
              Viswa Designers, <span className="grad-brand">Rajahmundry</span>
            </h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-ink-soft">
              The whole collection is on the shelf, and most of what we make never reaches the
              website. If you are coming for a bridal set, book ahead — those appointments run long.
            </p>

            <dl className="mt-9 grid gap-6 sm:grid-cols-2">
              <Block k="Address">
                {BRAND.city}
                <br />
                India
              </Block>
              <Block k="Phone">
                <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="hover:text-peacock-600">
                  {BRAND.phone}
                </a>
              </Block>
              <Block k="Email">
                <a href={`mailto:${BRAND.email}`} className="hover:text-peacock-600">
                  {BRAND.email}
                </a>
              </Block>
              <Block k="Follow">
                <span className="mt-1 flex gap-2">
                  <Social href={BRAND.instagram} label="Instagram">
                    <Instagram />
                  </Social>
                  <Social href={BRAND.youtube} label="YouTube">
                    <Youtube />
                  </Social>
                  <Social
                    href={`https://wa.me/${BRAND.phone.replace(/\D/g, "")}`}
                    label="WhatsApp"
                  >
                    <Whatsapp />
                  </Social>
                </span>
              </Block>
            </dl>

            <div className="mt-10 overflow-hidden rounded-3xl border border-ink/10">
              <table className="w-full text-left text-[0.95rem]">
                <caption className="eyebrow border-b border-ink/10 bg-ivory px-5 py-4 text-left text-ink-soft">
                  Opening hours
                </caption>
                <tbody>
                  {HOURS.map(([d, h]) => (
                    <tr key={d} className="border-b border-ink/8 last:border-0">
                      <th scope="row" className="px-5 py-3.5 font-medium">
                        {d}
                      </th>
                      <td className="px-5 py-3.5 text-right text-ink-soft">{h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}

function Block({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="eyebrow mb-1.5 text-ink-soft">{k}</dt>
      <dd className="leading-relaxed">{children}</dd>
    </div>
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
      className="grid h-11 w-11 place-items-center rounded-full border border-ink/14 transition-colors hover:border-peacock-600 hover:bg-peacock-600 hover:text-gold-200"
    >
      {children}
    </a>
  );
}
