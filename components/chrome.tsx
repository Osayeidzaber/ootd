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
const ease = [0.22, 1, 0.36, 1] as const;

const nav: [string, string][] = [
  ["/shop", "Collection"],
  ["/shop?c=New", "New Drops"],
  ["/#highlights", "Highlights"],
  ["/#preorder", "Preorder"],
];

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="paper-badge inline-flex items-center rounded-lg px-2 py-1">
        <Image
          src="/brand/logo-mark.png"
          alt="OOTD"
          width={80}
          height={34}
          priority
          className={compact ? "h-5 w-auto object-contain" : "h-6 w-auto object-contain"}
        />
      </span>
      <span className="hidden flex-col leading-none lg:flex">
        <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink">Cross Borders</span>
        <span className="mt-0.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ash">Estd. 2023 · BD</span>
      </span>
    </span>
  );
}

function DesktopNavLinks() {
  const path = usePathname();
  const sp = useSearchParams();
  const queryCat = sp.get("c");

  const isNavActive = (href: string) => {
    if (href === "/shop") return path === "/shop" && queryCat !== "New";
    if (href === "/shop?c=New") return path === "/shop" && queryCat === "New";
    return false;
  };

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-4 md:flex lg:gap-7">
      {nav.map(([h, l]) => {
        const active = isNavActive(h);
        return (
          <Link
            key={h}
            href={h}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap font-mono text-[0.74rem] uppercase tracking-[0.12em] transition-colors ${
              active ? "font-semibold text-gold" : "text-ink/80 hover:text-ink"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </nav>
  );
}

/** Architectural editorial topbar with live query-aware active state, 44px touch targets, and focus-trapped mobile drawer. */
export function Header() {
  const { lines } = useCart();
  const path = usePathname();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const prev = useRef(n);
  const drawerRef = useRef<HTMLElement>(null);
  const [pulse, setPulse] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  const closeMenu = useCallback(() => setMenu(false), []);
  useDialog(menu, closeMenu, drawerRef);

  useEffect(() => {
    if (n > prev.current) setPulse((k) => k + 1);
    prev.current = n;
  }, [n]);

  useEffect(() => setMenu(false), [path]);

  useEffect(() => {
    const on = () => setScrolled(scrollY > 18);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Top editorial dispatch strip */}
      <div
        className={`border-b border-white/10 bg-panel/95 transition-all duration-300 ${
          scrolled ? "h-0 overflow-hidden border-b-0 opacity-0" : "h-8 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ash sm:px-6">
          <span className="truncate">Outfit Of The Day 🇧🇩 · Preorder Based</span>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <span className="whitespace-nowrap text-gold">Bringing worldwide fashion</span>
            <a href={IG_EXTRAS} target="_blank" rel="noreferrer" className="whitespace-nowrap hover:text-ink">
              @ootd.extrass_ ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled || menu ? "border-white/10 bg-void/92 backdrop-blur-xl" : "border-white/5 bg-void/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" aria-label="OOTD Cross Borders home" className="shrink-0">
            <BrandLogo compact={scrolled} />
          </Link>

          <Suspense
            fallback={
              <nav aria-label="Main navigation" className="hidden items-center gap-4 md:flex lg:gap-7">
                {nav.map(([h, l]) => (
                  <Link key={h} href={h} className="whitespace-nowrap font-mono text-[0.74rem] uppercase tracking-[0.12em] text-ink/80">
                    {l}
                  </Link>
                ))}
              </nav>
            }
          >
            <DesktopNavLinks />
          </Suspense>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={IG}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-11 items-center whitespace-nowrap rounded-lg border border-white/12 px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink/80 transition-colors hover:border-gold/50 hover:text-gold xl:inline-flex"
            >
              @ootd.cross_borders
            </a>
            <Link
              key={pulse}
              href="/cart"
              aria-label={`Preorder bag, ${n} items`}
              className={`press ${pulse ? "bag-pulse " : ""}inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-ink px-3.5 py-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-gold`}
            >
              Bag
              <span className="grid min-w-5 place-items-center rounded bg-void px-1.5 py-0.5 text-[0.72rem] tabular-nums text-ink">{n}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-expanded={menu}
              aria-label="Toggle menu"
              className="press grid size-11 place-items-center rounded-lg border border-white/12 bg-panel md:hidden"
            >
              <span aria-hidden className="relative block h-3 w-4">
                <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${menu ? "top-[5px] rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${menu ? "top-[5px] -rotate-45" : "top-[9px]"}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Grouped mobile drawer with focus trap and aligned backdrop */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className={`fixed inset-0 z-30 bg-black/65 backdrop-blur-sm md:hidden ${scrolled ? "top-16" : "top-24"}`}
            />
            <motion.nav
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
              className="glass-menu relative z-40 border-b border-white/10 px-5 py-5 md:hidden"
            >
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-gold">Explore</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {nav.map(([h, l]) => (
                  <Link key={h} href={h} onClick={closeMenu} className="min-h-11 rounded-xl px-3 py-3 font-mono text-[0.78rem] uppercase tracking-[0.1em] text-ink/90 hover:bg-white/5">
                    {l}
                  </Link>
                ))}
              </div>

              <p className="mt-4 border-t border-white/10 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-gold">
                Categories
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {categories.map((c) => (
                  <Link
                    key={c}
                    href={`/shop?c=${c}`}
                    onClick={closeMenu}
                    className="min-h-11 rounded-xl px-3 py-3 font-mono text-[0.78rem] uppercase tracking-[0.1em] text-ink/90 hover:bg-white/5"
                  >
                    {c}
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4 font-mono text-[0.74rem]">
                <a href={IG} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center rounded-xl border border-white/15 px-3.5 py-2.5 text-ink">
                  @ootd.cross_borders ↗
                </a>
                <a href={IG_EXTRAS} target="_blank" rel="noreferrer" className="min-h-11 inline-flex items-center rounded-xl border border-gold/35 px-3.5 py-2.5 text-gold">
                  @ootd.extrass_ ↗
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
    <footer className="mt-28 border-t border-white/10 bg-panel/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:px-6">
        <div>
          <BrandLogo />
          <p className="mt-5 text-balance font-serif text-[1.65rem] leading-tight text-ink">
            Outfit Of The Day 🇧🇩 <span className="italic text-gold">— bringing worldwide fashion.</span>
          </p>
          <p className="mt-3 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ash">Preorder based · Estd. 2023</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={IG}
              target="_blank"
              rel="noreferrer"
              className="press inline-flex min-h-11 items-center rounded-xl bg-ink px-4 py-2.5 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-gold"
            >
              @ootd.cross_borders ↗
            </a>
            <a
              href={IG_EXTRAS}
              target="_blank"
              rel="noreferrer"
              className="press inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 py-2.5 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink/85 hover:border-gold/50 hover:text-gold"
            >
              @ootd.extrass_ ↗
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-[0.74rem] uppercase tracking-[0.16em] text-gold">Collection</h3>
          <ul className="mt-4 space-y-2.5 text-small text-ink/75">
            <li>
              <Link className="hover:text-ink" href="/shop">
                Shop all preorders
              </Link>
            </li>
            <li>
              <Link className="hover:text-ink" href="/shop?c=New">
                New drops
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c}>
                <Link className="hover:text-ink" href={`/shop?c=${c}`}>
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[0.74rem] uppercase tracking-[0.16em] text-gold">Cross-Border</h3>
          <ul className="mt-4 space-y-2.5 text-small text-ink/75">
            <li>
              <Link className="hover:text-ink" href="/#highlights">
                Reviews &amp; Fit game
              </Link>
            </li>
            <li>
              <Link className="hover:text-ink" href="/#preorder">
                How preorder works
              </Link>
            </li>
            <li>
              <Link className="hover:text-ink" href="/cart">
                Preorder bag
              </Link>
            </li>
            <li>
              <a className="hover:text-ink" href={IG_DM} target="_blank" rel="noreferrer">
                DM for size chart ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-void/70 p-5">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-gold">Dispatch Note ✈️</p>
          <p className="mt-2.5 text-pretty text-small text-ink/75">
            Every drop is sourced internationally on preorder and flown into Bangladesh. Confirmed via Instagram DM with full size-chart guidance.
          </p>
          <p className="mt-4 font-mono text-[0.72rem] text-ash">Dhaka: ৳80 · Nationwide BD: ৳150</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-6 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash sm:flex-row sm:items-center lg:px-6">
          <span>© 2026 OOTD Cross Borders · Estd. 2023</span>
          <span>@ootd.cross_borders · @ootd.extrass_ · Bangladesh 🇧🇩</span>
        </div>
      </div>
    </footer>
  );
}
