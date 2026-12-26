"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { NAV } from "@/lib/site";
import { useStore } from "@/lib/store";
import { Logo } from "./Logo";
import { Arrow, Bag, Close, Heart, Menu } from "./Icons";

/* How far the page is scrolled lives outside React, so the navbar reads it
   through useSyncExternalStore rather than copying it into state. */
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const pastHero = () => window.scrollY > 40;
const atTop = () => false;

export function Nav() {
  const pathname = usePathname();
  const { cartCount, wishlist, openDrawer } = useStore();
  const [active, setActive] = useState("Home");
  const [openAt, setOpenAt] = useState<string | null>(null);

  const onHome = pathname === "/";
  const open = openAt === pathname;
  const solid = useSyncExternalStore(subscribeScroll, pastHero, atTop);

  // scrollspy across the one-pager
  useEffect(() => {
    if (!onHome) return;
    const ids = NAV.map((n) => n.href.split("#")[1]).filter(Boolean) as string[];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) {
          const match = NAV.find((n) => n.href.endsWith("#" + vis.target.id));
          if (match) setActive(match.label);
        } else if (window.scrollY < 300) setActive("Home");
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
        <nav
          className={`mx-auto flex max-w-[1480px] items-center gap-3 rounded-full py-2 pl-5 pr-2 transition-[background,box-shadow,border-color] duration-500 sm:gap-5 sm:pl-7 ${
            solid ? "glass shadow-[0_18px_50px_-22px_rgba(4,24,20,.9)]" : "glass"
          }`}
        >
          <Link href="/" aria-label="Viswa Designers — home" className="shrink-0 py-1">
            <Logo />
          </Link>

          {/* desktop links */}
          <ul className="mx-auto hidden items-center gap-1 xl:flex">
            {NAV.map((n) => {
              const isActive = onHome ? active === n.label : n.href === pathname;
              return (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    className={`relative block whitespace-nowrap rounded-full px-2.5 py-2.5 text-[0.84rem] font-medium min-[1440px]:px-4 min-[1440px]:text-[0.9rem] transition-colors duration-300 ${
                      isActive
                        ? "bg-gold-400 text-peacock-900"
                        : "text-gold-100/80 hover:text-gold-200"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <IconBtn
              label={`Wishlist, ${wishlist.length} saved`}
              count={wishlist.length}
              onClick={() => openDrawer("wishlist")}
            >
              <Heart />
            </IconBtn>
            <IconBtn
              label={`Bag, ${cartCount} items`}
              count={cartCount}
              onClick={() => openDrawer("cart")}
            >
              <Bag />
            </IconBtn>

            <Link href="/contact" className="btn btn-gold hidden whitespace-nowrap !py-2.5 !pl-5 sm:inline-flex">
              Visit the Store
              <span className="btn-chip">
                <Arrow />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOpenAt(open ? null : pathname)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/30 text-gold-200 xl:hidden"
            >
              {open ? <Menu /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>

      {/* mobile sheet */}
      <div
        className={`fixed inset-0 z-[49] bg-peacock-950/70 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpenAt(null)}
        aria-hidden
      />
      <div
        className={`fixed inset-x-3 top-[86px] z-[50] max-h-[calc(100dvh-98px)] overflow-y-auto overscroll-contain rounded-3xl bg-peacock-900 p-3 transition-all duration-400 ease-[cubic-bezier(.22,1,.36,1)] xl:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="mb-2 flex justify-end">
          <button
            onClick={() => setOpenAt(null)}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-full bg-peacock-800 text-gold-200"
          >
            <Close />
          </button>
        </div>
        <ul className="grid gap-1">
          {NAV.map((n) => (
            <li key={n.label}>
              <Link
                href={n.href}
                onClick={() => setOpenAt(null)}
                className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-gold-100 transition-colors hover:bg-peacock-800"
              >
                {n.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 grid grid-cols-2 gap-2">
            <Link href="/shop" onClick={() => setOpenAt(null)} className="btn btn-light justify-center !px-5">
              Shop all
            </Link>
            <Link href="/contact" onClick={() => setOpenAt(null)} className="btn btn-gold justify-center !px-5">
              Visit store
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

function IconBtn({
  children,
  count,
  label,
  onClick,
}: {
  children: React.ReactNode;
  count: number;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative grid h-11 w-11 place-items-center rounded-full border border-gold-400/25 text-gold-200 transition-all duration-300 hover:border-gold-400/70 hover:bg-peacock-800"
    >
      {children}
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-[19px] min-w-[19px] place-items-center rounded-full bg-gold-400 px-1 text-[0.65rem] font-bold text-peacock-900">
          {count}
        </span>
      )}
    </button>
  );
}
