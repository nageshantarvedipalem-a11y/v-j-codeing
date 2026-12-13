export const inr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** wrap an index into [0, len) */
export const wrap = (i: number, len: number) => ((i % len) + len) % len;
