import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Header, Footer } from "@/components/chrome";
import { BagDrawer } from "@/components/bag-drawer";
import { Preloader } from "@/components/preloader";
import { Sparks } from "@/components/motion";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-sans" });
const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], weight: "800", variable: "--f-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-mono" });

export const metadata: Metadata = {
  title: "OOTD Cross Borders — Outfit Of The Day 🇧🇩",
  description:
    "Outfit Of The Day 🇧🇩 · Preorder based · Bringing worldwide fashion · Estd. 2023 · @ootd.cross_borders & @ootd.extrass_",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: "OOTD Cross Borders", locale: "en_BD" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#f5f4f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-xl bg-gold px-4 py-3 font-mono text-small font-semibold text-void opacity-0 transition-transform focus:translate-y-0 focus:opacity-100"
        >
          Skip to content
        </a>
        <Sparks>
          <CartProvider>
            <Preloader />
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
            <BagDrawer />
          </CartProvider>
        </Sparks>
      </body>
    </html>
  );
}
