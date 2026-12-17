"use client";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { useDialog } from "./use-dialog";
import { categories } from "@/lib/products";

export const IG = "https://www.instagram.com/ootd.cross_borders/";
export const IG_DM = "https://ig.me/m/ootd.cross_borders";
export const IG_EXTRAS = "https://www.instagram.com/ootd.extrass_/";

const nav: [string, string][] = [
  ["/shop", "Shop"],
  ["/lookbook", "Lookbook"],
  ["/preorder", "Preorder"],
];

export function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <Image src="/brand/logo-mark.png" alt="OOTD" width={72} height={30} priority className="h-6 w-auto object-contain" />
    </span>
  );
}

function DesktopNavLinks() {
  const path = usePathname();
  const sp = useSearchParams();
  const queryCat = sp.get("c");

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
      {nav.map(([h, l]) => {
        const active = h === "/shop" && path === "/shop" && !queryCat;
        return (
          <Link
            key={h}
            href={h}
            aria-current={active ? "page" : undefined}
            className={`text-small transition-colors ${active ? "text-ink underline underline-offset-4" : "text-ash hover:text-ink"}`}
          >
            {l}
          </Link>
        );
      })}
    </nav>
  );
}

export function Header() {
  const { lines } = useCart();
  const path = usePathname();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const drawerRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);

  const closeMenu = useCallback(() => setMenu(false), []);
  useDialog(menu, closeMenu, drawerRef);
  useEffect(() => setMenu(false), [path]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-void/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" aria-label="OOTD home" className="shrink-0">
          <BrandLogo />
        </Link>

        <Suspense
          fallback={
            <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
              {nav.map(([h, l]) => (
                <Link key={h} href={h} className="text-small text-ash">
                  {l}
                </Link>
              ))}
            </nav>
          }
        >
          <DesktopNavLinks />
        </Suspense>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            aria-label={`Bag, ${n} items`}
            className="inline-flex min-h-11 items-center text-small text-ink hover:opacity-70"
          >
            Bag{n > 0 ? ` (${n})` : ""}
          </Link>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label="Toggle menu"
            className="grid size-11 place-items-center md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${menu ? "top-[5px] rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${menu ? "top-[5px] -rotate-45" : "top-[9px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 top-16 z-30 bg-black/25 backdrop-blur-xs md:hidden"
            />
            <motion.nav
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
              className="relative z-40 border-b border-black/10 bg-void px-5 py-6 md:hidden"
            >
              <div className="flex flex-col gap-1">
                <Link href="/shop" onClick={closeMenu} className="py-2.5 text-lead text-ink">
                  Shop all
                </Link>
                {categories.map((c) => (
                  <Link key={c} href={`/shop?c=${c}`} onClick={closeMenu} className="py-2 text-body text-ash hover:text-ink">
                    {c}
                  </Link>
                ))}
                <Link href="/preorder" onClick={closeMenu} className="mt-2 border-t border-black/8 pt-4 text-body text-ash hover:text-ink">
                  Preorder info
                </Link>
                <a href={IG} target="_blank" rel="noreferrer" className="py-2 text-body text-ash hover:text-ink">
                  @ootd.cross_borders ↗
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-28 border-t border-black/8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 text-small text-ash sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span>· Estd. 2023 · Bangladesh</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a href={IG} target="_blank" rel="noreferrer" className="hover:text-ink">
            @ootd.cross_borders
          </a>
          <a href={IG_EXTRAS} target="_blank" rel="noreferrer" className="hover:text-ink">
            @ootd.extrass_
          </a>
        </div>
      </div>
    </footer>
  );
}
