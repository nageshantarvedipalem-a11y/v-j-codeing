"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { inr } from "@/lib/format";
import { BRAND } from "@/lib/site";
import { asset } from "@/lib/asset";
import { TERMS_ACCEPT_ENDPOINT, TERMS_URL, TERMS_VERSION } from "@/lib/terms";
import { Arrow, Bag, Check, Minus, Plus, Whatsapp } from "@/components/Icons";

const SHIPPING_FREE_OVER = 2500;
const SHIPPING = 120;

export function CartView() {
  const { lines, cartTotal, setQty, remove, clear, ready } = useStore();
  const [note, setNote] = useState("");
  const [placed, setPlaced] = useState(false);
  // Terms & Conditions: the customer must tick the box (never pre-ticked) and give a name and mobile,
  // so the store has a record of who accepted which version and when.
  const [name, setName] = useState(() => savedBuyer().name);
  const [phone, setPhone] = useState(() => savedBuyer().phone);
  const [accepted, setAccepted] = useState(false);
  const [tried, setTried] = useState(false);
  const [recorded, setRecorded] = useState<"" | "saving" | "ok" | "failed">("");

  const phone10 = phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const phoneOk = /^[6-9]\d{9}$/.test(phone10);
  const nameOk = name.trim().length >= 2;
  const canOrder = accepted && phoneOk && nameOk;

  const ship = cartTotal === 0 || cartTotal >= SHIPPING_FREE_OVER ? 0 : SHIPPING;
  const total = cartTotal + ship;

  const waText = encodeURIComponent(
    `Hi Viswa Designers, I'd like to order:\n\n${lines
      .map(
        ({ product, line }) =>
          `• ${product.name}${line.size && line.size !== "One size" ? ` (${line.size})` : ""} × ${
            line.qty
          } — ${inr(product.price * line.qty)}`,
      )
      .join("\n")}\n\nTotal: ${inr(total)}${note ? `\n\nNote: ${note}` : ""}\n\nName: ${name.trim()}\nMobile: ${phone10}\n\nTerms: I have read and accept the Terms & Conditions (24K Gold Sheet Jewellery, version ${TERMS_VERSION}).`,
  );

  function recordAcceptance() {
    setRecorded("saving");
    try {
      localStorage.setItem("vj-buyer", JSON.stringify({ name: name.trim(), phone: phone10 }));
    } catch {}
    // text/plain keeps this a simple request (no preflight); keepalive lets it finish while WhatsApp opens.
    fetch(TERMS_ACCEPT_ENDPOINT, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        accepted: true,
        version: TERMS_VERSION,
        source: "website",
        name: name.trim(),
        phone: phone10,
        total,
        pageUrl: window.location.href,
        items: lines.map(({ product, line }) => ({
          name: product.name,
          size: line.size && line.size !== "One size" ? line.size : "",
          qty: line.qty,
          price: product.price,
        })),
      }),
    })
      .then((r) => setRecorded(r.ok ? "ok" : "failed"))
      .catch(() => setRecorded("failed"));
  }

  if (!ready) {
    return <div className="min-h-[40vh] bg-white" aria-busy="true" />;
  }

  if (placed) {
    return (
      <section className="grid min-h-[52vh] place-items-center bg-white px-6 py-24 text-center">
        <div>
          <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-peacock-600 text-gold-200">
            <Check width={26} height={26} />
          </span>
          <h2 className="display text-3xl">Request sent</h2>
          <p className="mx-auto mt-3 max-w-[44ch] text-ink-soft">
            We have your bag. Someone from the store will confirm making charges, shipping and
            payment with you on WhatsApp, usually within a few hours.
          </p>
          <p className="mx-auto mt-4 max-w-[44ch] text-[0.88rem] text-ink-soft">
            {recorded === "ok"
              ? `✓ Your acceptance of the Terms & Conditions (version ${TERMS_VERSION}) has been recorded.`
              : recorded === "saving"
                ? "Recording your acceptance of the Terms & Conditions…"
                : recorded === "failed"
                  ? "Your acceptance is included in your WhatsApp message."
                  : ""}
          </p>
          <Link href="/shop" className="btn btn-primary mt-8">
            Keep browsing
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="grid min-h-[52vh] place-items-center bg-white px-6 py-24 text-center">
        <div>
          <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-ivory-200 text-peacock-600">
            <Bag width={26} height={26} />
          </span>
          <h2 className="display text-3xl">Your bag is empty</h2>
          <p className="mx-auto mt-3 max-w-[40ch] text-ink-soft">
            Start on the rail, or let the sets do the choosing for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-primary">
              Shop all pieces
              <span className="btn-chip">
                <Arrow />
              </span>
            </Link>
            <Link href="/#style-the-set" className="btn btn-ghost">
              See the sets
              <span className="btn-chip">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="display text-2xl">
              {lines.length} {lines.length === 1 ? "line" : "lines"} in your bag
            </h2>
            <button
              onClick={clear}
              className="text-sm text-ink-soft underline underline-offset-4 hover:text-kempu-500"
            >
              Empty the bag
            </button>
          </div>

          <ul className="grid gap-6">
            {lines.map(({ product, line }) => (
              <li
                key={product.slug + (line.size ?? "")}
                className="flex gap-5 border-b border-ink/8 pb-6"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative h-32 w-28 shrink-0 overflow-hidden rounded-2xl bg-ivory-200"
                >
                  <Image src={product.images[0]} alt={product.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                    {product.metal} · {product.groupLabel}
                  </p>
                  <Link
                    href={`/product/${product.slug}`}
                    className="mt-1 font-medium leading-snug hover:text-peacock-600"
                  >
                    {product.name}
                  </Link>
                  {line.size && line.size !== "One size" && (
                    <p className="text-sm text-ink-soft">Size {line.size}</p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
                    <div className="flex items-center gap-1 rounded-full border border-ink/12 p-1">
                      <button
                        onClick={() => setQty(product.slug, line.size, line.qty - 1)}
                        aria-label="Decrease quantity"
                        className="grid h-8 w-8 place-items-center rounded-full hover:bg-ivory-200"
                      >
                        <Minus />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{line.qty}</span>
                      <button
                        onClick={() => setQty(product.slug, line.size, line.qty + 1)}
                        aria-label="Increase quantity"
                        className="grid h-8 w-8 place-items-center rounded-full hover:bg-ivory-200"
                      >
                        <Plus />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(product.slug, line.size)}
                      className="text-sm text-ink-soft underline underline-offset-4 hover:text-kempu-500"
                    >
                      Remove
                    </button>
                    <span className="ml-auto display text-[1.15rem] text-peacock-600">
                      {inr(product.price * line.qty)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-ink/10 bg-ivory p-6">
            <h2 className="display mb-5 text-xl">Order summary</h2>
            <dl className="grid gap-3 text-[0.95rem]">
              <Row k="Subtotal" v={inr(cartTotal)} />
              <Row k="Shipping" v={ship === 0 ? "Free" : inr(ship)} />
              {ship > 0 && (
                <p className="text-[0.85rem] text-ink-soft">
                  Free over {inr(SHIPPING_FREE_OVER)} — add {inr(SHIPPING_FREE_OVER - cartTotal)}{" "}
                  more.
                </p>
              )}
              <div className="mt-2 flex items-baseline justify-between border-t border-ink/10 pt-4">
                <dt className="font-medium">Total</dt>
                <dd className="display text-2xl">{inr(total)}</dd>
              </div>
            </dl>

            <label className="mt-5 block">
              <span className="eyebrow mb-2 block text-ink-soft">Anything we should know?</span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Sizing, a date you need it by, a design to match…"
                className="w-full resize-none rounded-2xl border border-ink/12 bg-white p-3.5 text-[0.92rem] outline-none transition-colors placeholder:text-ink-soft/70 focus:border-peacock-600"
              />
            </label>

            <div className="mt-5 grid gap-3">
              <label className="block">
                <span className="eyebrow mb-2 block text-ink-soft">Your name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  className={`w-full rounded-2xl border bg-white p-3.5 text-[0.92rem] outline-none focus:border-peacock-600 ${tried && !nameOk ? "border-kempu-500" : "border-ink/12"}`}
                />
              </label>
              <label className="block">
                <span className="eyebrow mb-2 block text-ink-soft">WhatsApp mobile number</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile"
                  className={`w-full rounded-2xl border bg-white p-3.5 text-[0.92rem] outline-none focus:border-peacock-600 ${tried && !phoneOk ? "border-kempu-500" : "border-ink/12"}`}
                />
              </label>
            </div>

            <label
              className={`mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-[0.88rem] leading-relaxed ${
                tried && !accepted ? "border-kempu-500 bg-kempu-500/5" : "border-ink/12 bg-white"
              }`}
            >
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-peacock-600"
              />
              <span>
                I have read and accept the{" "}
                <a href={asset(`${TERMS_URL}/`)} target="_blank" rel="noreferrer" className="font-semibold text-peacock-600 underline underline-offset-2">
                  Terms &amp; Conditions
                </a>{" "}
                for 24K Gold Sheet Jewellery, including the product composition, return and exchange
                benefits, 12-month waiting period and parcel-opening video.
              </span>
            </label>
            {tried && !canOrder && (
              <p className="mt-2 text-[0.82rem] font-medium text-kempu-500">
                {!nameOk ? "Please enter your name. " : ""}
                {!phoneOk ? "Please enter a valid 10-digit mobile number. " : ""}
                {!accepted ? "Please tick the box to accept the Terms & Conditions before ordering." : ""}
              </p>
            )}

            <a
              href={canOrder ? `https://wa.me/${BRAND.phone.replace(/\D/g, "")}?text=${waText}` : "#"}
              target="_blank"
              rel="noreferrer noopener"
              aria-disabled={!canOrder}
              onClick={(e) => {
                if (!canOrder) {
                  e.preventDefault();
                  setTried(true);
                  return;
                }
                recordAcceptance();
                setPlaced(true);
              }}
              className={`btn btn-primary mt-5 w-full justify-center !pl-7 ${canOrder ? "" : "opacity-50"}`}
            >
              Confirm on WhatsApp
              <span className="btn-chip">
                <Whatsapp />
              </span>
            </a>
            <p className="mt-3 text-center text-[0.82rem] leading-relaxed text-ink-soft">
              Orders are confirmed by hand. Nothing is charged here — the store confirms the final
              amount with you before any payment.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

/** Name and mobile from the last order on this device (the tick box is never remembered). */
function savedBuyer(): { name: string; phone: string } {
  if (typeof window === "undefined") return { name: "", phone: "" };
  try {
    const saved = JSON.parse(localStorage.getItem("vj-buyer") || "{}");
    return { name: String(saved.name ?? ""), phone: String(saved.phone ?? "") };
  } catch {
    return { name: "", phone: "" };
  }
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <dt className="text-ink-soft">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}
