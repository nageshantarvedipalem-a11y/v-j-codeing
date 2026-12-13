import { TICKER } from "@/lib/site";

export function Ticker({ className = "" }: { className?: string }) {
  const run = (key: string) => (
    <div className="flex shrink-0 items-center" key={key} aria-hidden={key === "b"}>
      {TICKER.map(([head, tail], i) => (
        <span key={head + i} className="flex items-center whitespace-nowrap">
          <span className="eyebrow !text-[0.78rem] !tracking-[0.22em] text-gold-300">{head}</span>
          <span className="ml-3 text-[0.93rem] text-gold-100/70">{tail}</span>
          <span className="mx-6 text-gold-400/70">&#9670;</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`ticker-strip relative overflow-hidden border-y border-gold-400/20 bg-peacock-900 py-3.5 ${className}`}
    >
      <div className="ticker-track">
        {run("a")}
        {run("b")}
      </div>
    </div>
  );
}
