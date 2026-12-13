import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Drawer } from "@/components/Drawer";
import { Toasts } from "@/components/Toasts";
import { BRAND } from "@/lib/site";

/* one display face and one text face — the whole site is built on these two */
const display = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const serif = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["italic", "normal"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://viswajewels.com"),
  title: {
    default: "Viswa Designers — 24K Goldsheet Jewellery",
    template: "%s · Viswa Designers",
  },
  description: BRAND.blurb,
  openGraph: {
    title: "Viswa Designers — 24K Goldsheet Jewellery",
    description: BRAND.blurb,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body className="antialiased">
        <StoreProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
          <Drawer />
          <Toasts />
        </StoreProvider>
      </body>
    </html>
  );
}
