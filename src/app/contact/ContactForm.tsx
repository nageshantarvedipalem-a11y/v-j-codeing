"use client";

import { useState } from "react";
import { BRAND } from "@/lib/site";
import { Arrow, Check, Whatsapp } from "@/components/Icons";

const INPUT =
  "w-full rounded-2xl border border-ink/12 bg-white px-4 py-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-ink-soft/70 focus:border-peacock-600";

const REASONS = [
  "A piece I saw on the site",
  "Customise / redesign my old gold",
  "A full bridal set",
  "Something else",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    reason: REASONS[0],
    message: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const waText = encodeURIComponent(
    `Hi Viswa Designers.\n\nName: ${form.name}\nPhone: ${form.phone}\nAbout: ${form.reason}\n\n${form.message}`,
  );

  if (sent) {
    return (
      <div className="rounded-3xl border border-ink/10 bg-ivory p-10 text-center">
        <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-peacock-600 text-gold-200">
          <Check width={24} height={24} />
        </span>
        <h3 className="display text-2xl">Thank you, {form.name.split(" ")[0] || "friend"}</h3>
        <p className="mx-auto mt-2 max-w-[38ch] text-ink-soft">
          Your enquiry is on its way. We usually reply the same day, on WhatsApp.
        </p>
        <button onClick={() => setSent(false)} className="btn btn-ghost mt-7">
          Send another
          <span className="btn-chip">
            <Arrow />
          </span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(
          `https://wa.me/${BRAND.phone.replace(/\D/g, "")}?text=${waText}`,
          "_blank",
          "noopener",
        );
        setSent(true);
      }}
      className="rounded-3xl border border-ink/10 bg-ivory p-7"
    >
      <h2 className="display mb-6 text-2xl">Tell us what you are after</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name">
          <input
            required
            value={form.name}
            onChange={set("name")}
            placeholder="Deepti"
            className={INPUT}
          />
        </Field>
        <Field label="Phone / WhatsApp">
          <input
            required
            type="tel"
            inputMode="tel"
            pattern="[0-9+\s-]{8,}"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+91 ….."
            className={INPUT}
          />
        </Field>
      </div>

      <Field label="What is it about?" className="mt-4">
        <select value={form.reason} onChange={set("reason")} className={INPUT}>
          {REASONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </Field>

      <Field label="Anything else" className="mt-4">
        <textarea
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="A design you have in mind, a date you need it by, a budget…"
          className={`${INPUT} resize-none`}
        />
      </Field>

      <button type="submit" className="btn btn-primary mt-6 w-full justify-center !pl-7">
        Send on WhatsApp
        <span className="btn-chip">
          <Whatsapp />
        </span>
      </button>
      <p className="mt-3 text-center text-[0.82rem] text-ink-soft">
        This opens WhatsApp with your message ready — nothing is sent until you press send there.
      </p>

    </form>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow mb-2 block text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
