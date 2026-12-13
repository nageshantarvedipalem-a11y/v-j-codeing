import Link from "next/link";
import { Arrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="grid min-h-[76svh] place-items-center bg-peacock-900 px-6 text-center text-gold-100">
      <div>
        <p className="display text-[clamp(5rem,16vw,11rem)] leading-none text-gold-400/25">404</p>
        <h1 className="display mt-2 text-[clamp(1.8rem,4.5vw,3rem)] text-white">
          That piece is not on the rail
        </h1>
        <p className="mx-auto mt-4 max-w-[42ch] text-gold-100/65">
          The page you were after has moved or never existed. The collection has not gone anywhere.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-gold">
            Browse the collection
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
          <Link href="/" className="btn btn-light">
            Back home
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
