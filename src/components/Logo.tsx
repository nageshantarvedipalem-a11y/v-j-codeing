export function Logo({ dark = false }: { dark?: boolean }) {
  const gold = dark ? "#0e5244" : "#d9b96a";
  const text = dark ? "#16201d" : "#ffffff";
  const sub = dark ? "#5b6a65" : "rgba(242,220,164,.75)";
  return (
    <span className="flex flex-col items-center leading-none select-none">
      <svg viewBox="0 0 40 18" width="30" height="14" aria-hidden className="mb-1">
        <path
          d="M20 1c3 0 5.5 2.4 5.5 5.2 0 3.6-3.4 6.2-5.5 8.3-2.1-2.1-5.5-4.7-5.5-8.3C14.5 3.4 17 1 20 1Z"
          fill={gold}
        />
        <path d="M5 8c3.2 0 5.6 1.6 7.2 3.4C10.4 12.6 8 13.2 5 13c1.2-1.6 1.2-3.4 0-5Z" fill={gold} opacity=".65" />
        <path d="M35 8c-3.2 0-5.6 1.6-7.2 3.4 1.8 1.2 4.2 1.8 7.2 1.6-1.2-1.6-1.2-3.4 0-5Z" fill={gold} opacity=".65" />
      </svg>
      <span
        className="display text-[1.35rem] tracking-[0.3em] pl-[0.3em]"
        style={{ color: text }}
      >
        VISWA
      </span>
      <span
        className="text-[0.44rem] font-semibold tracking-[0.42em] pl-[0.42em] mt-[3px]"
        style={{ color: sub }}
      >
        DESIGNERS
      </span>
    </span>
  );
}
