import Link from "next/link";

export function PageHead({
  eyebrow,
  title,
  accent,
  note,
  crumb,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  note?: string;
  crumb?: { label: string; href: string }[];
}) {
  return (
    <header className="relative overflow-hidden bg-peacock-900 px-6 pb-16 pt-[136px] text-gold-100">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[6%] top-[-40%] h-[460px] w-[460px] rounded-full bg-gold-500/15 blur-[120px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-[8%] bottom-[-60%] h-[420px] w-[420px] rounded-full bg-peacock-500/25 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1400px]">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[0.8rem]">
            <Link href="/" className="text-gold-100/55 transition-colors hover:text-gold-200">
              Home
            </Link>
            {crumb.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <span className="text-gold-400/50">/</span>
                <Link href={c.href} className="text-gold-100/55 transition-colors hover:text-gold-200">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <span className="eyebrow eyebrow-rule mb-5 block w-fit text-gold-300">{eyebrow}</span>
        <h1 className="display max-w-[20ch] text-[clamp(2.4rem,6vw,4.8rem)] text-white">
          {title} {accent && <span className="grad-gold">{accent}</span>}
        </h1>
        {note && (
          <p className="mt-5 max-w-[56ch] text-[1.02rem] leading-relaxed text-gold-100/65">{note}</p>
        )}
      </div>
    </header>
  );
}
