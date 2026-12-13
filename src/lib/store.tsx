"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { PRODUCTS, type Product } from "./catalog";

export type CartLine = { slug: string; qty: number; size?: string };

type Toast = { id: number; title: string; sub?: string; image?: string };

/* ------------------------------------------------------------------ *
 * The bag and wishlist live in localStorage, which is an external
 * store, so they are read through useSyncExternalStore rather than
 * copied into React state inside an effect. The first subscribe runs
 * after hydration, which is where the stored value is picked up — so
 * the server HTML and the first client render always agree.
 * ------------------------------------------------------------------ */

const CART_KEY = "viswa.cart.v1";
const WISH_KEY = "viswa.wish.v1";

type Snapshot = { cart: CartLine[]; wishlist: string[]; ready: boolean };

const EMPTY: Snapshot = { cart: [], wishlist: [], ready: false };

let snapshot: Snapshot = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function persist(next: Snapshot) {
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(next.cart));
    window.localStorage.setItem(WISH_KEY, JSON.stringify(next.wishlist));
  } catch {
    /* private mode, quota — the session still works, it just will not persist */
  }
}

function commit(next: Snapshot, save = true) {
  snapshot = next;
  if (save) persist(next);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!hydrated) {
    hydrated = true;
    commit(
      { cart: read<CartLine[]>(CART_KEY, []), wishlist: read<string[]>(WISH_KEY, []), ready: true },
      false,
    );
  }
  // another tab changed the bag
  const onStorage = (e: StorageEvent) => {
    if (e.key === CART_KEY || e.key === WISH_KEY) {
      commit(
        {
          cart: read<CartLine[]>(CART_KEY, []),
          wishlist: read<string[]>(WISH_KEY, []),
          ready: true,
        },
        false,
      );
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => EMPTY;

/* ------------------------------------------------------------------ */

type StoreValue = {
  cart: CartLine[];
  wishlist: string[];
  ready: boolean;
  add: (slug: string, opts?: { size?: string; qty?: number; silent?: boolean }) => void;
  addMany: (slugs: string[], label?: string) => void;
  setQty: (slug: string, size: string | undefined, qty: number) => void;
  remove: (slug: string, size?: string) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  isWished: (slug: string) => boolean;
  cartCount: number;
  cartTotal: number;
  lines: { product: Product; line: CartLine }[];
  toasts: Toast[];
  drawer: null | "cart" | "wishlist";
  openDrawer: (d: null | "cart" | "wishlist") => void;
};

const Ctx = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const { cart, wishlist, ready } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [drawer, setDrawer] = useState<null | "cart" | "wishlist">(null);

  // lock the page behind an open drawer (writing to the DOM, an external system)
  useEffect(() => {
    if (!drawer) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawer]);

  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((ts) => [...ts, { ...t, id }]);
    window.setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 2800);
  }, []);

  const add: StoreValue["add"] = useCallback(
    (slug, opts = {}) => {
      const { size, qty = 1, silent } = opts;
      const i = snapshot.cart.findIndex((l) => l.slug === slug && l.size === size);
      const next = [...snapshot.cart];
      if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + qty };
      else next.push({ slug, qty, size });
      commit({ ...snapshot, cart: next });

      if (!silent) {
        const p = PRODUCTS.find((x) => x.slug === slug);
        if (p) toast({ title: "Added to bag", sub: p.name, image: p.images[0] });
      }
    },
    [toast],
  );

  const addMany: StoreValue["addMany"] = useCallback(
    (slugs, label) => {
      const next = [...snapshot.cart];
      for (const slug of slugs) {
        const i = next.findIndex((l) => l.slug === slug && l.size === undefined);
        if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + 1 };
        else next.push({ slug, qty: 1 });
      }
      commit({ ...snapshot, cart: next });
      toast({ title: label ?? "Added to bag", sub: `${slugs.length} pieces` });
    },
    [toast],
  );

  const setQty: StoreValue["setQty"] = useCallback((slug, size, qty) => {
    const next =
      qty <= 0
        ? snapshot.cart.filter((l) => !(l.slug === slug && l.size === size))
        : snapshot.cart.map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l));
    commit({ ...snapshot, cart: next });
  }, []);

  const remove: StoreValue["remove"] = useCallback((slug, size) => {
    commit({
      ...snapshot,
      cart: snapshot.cart.filter((l) => !(l.slug === slug && l.size === size)),
    });
  }, []);

  const clear = useCallback(() => commit({ ...snapshot, cart: [] }), []);

  const toggleWish: StoreValue["toggleWish"] = useCallback(
    (slug) => {
      const has = snapshot.wishlist.includes(slug);
      commit({
        ...snapshot,
        wishlist: has ? snapshot.wishlist.filter((s) => s !== slug) : [...snapshot.wishlist, slug],
      });
      const p = PRODUCTS.find((x) => x.slug === slug);
      if (p) {
        toast({
          title: has ? "Removed from wishlist" : "Saved to wishlist",
          sub: p.name,
          image: p.images[0],
        });
      }
    },
    [toast],
  );

  const isWished = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const lines = useMemo(
    () =>
      cart
        .map((line) => {
          const product = PRODUCTS.find((p) => p.slug === line.slug);
          return product ? { product, line } : null;
        })
        .filter((x): x is { product: Product; line: CartLine } => x !== null),
    [cart],
  );

  const cartCount = useMemo(() => cart.reduce((n, l) => n + l.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => lines.reduce((n, { product, line }) => n + product.price * line.qty, 0),
    [lines],
  );

  const value: StoreValue = {
    cart,
    wishlist,
    ready,
    add,
    addMany,
    setQty,
    remove,
    clear,
    toggleWish,
    isWished,
    cartCount,
    cartTotal,
    lines,
    toasts,
    drawer,
    openDrawer: setDrawer,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside <StoreProvider>");
  return v;
}
