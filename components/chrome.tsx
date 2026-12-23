"use client";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Form from "next/form";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { useDialog } from "./use-dialog";
import { SlidingNumber } from "./ui/sliding-number";
import { categories } from "@/lib/products";

export const IG = "https://www.instagram.com/ootd.cross_borders/";
export const IG_DM = "https://ig.me/m/ootd.cross_borders";
export const IG_EXTRAS = "https://www.instagram.com/ootd.extrass_/";

const nav: [string, string][] = [
  ["/shop", "Shop"],
  ["/lookbook", "Lookbook"],
  ["/preorder", "Preorder"],
  ["/about", "About"],
];

export function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <Image src="/brand/logo-mark.png" alt="OOTD" width={72} height={30} priority className="h-9 w-auto object-contain mix-blend-multiply brightness-110 contrast-125" />
    </span>
  );
}

function DesktopNavLinks() {
  const path = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
      {nav.map(([h, l]) => {
        const active = path === h;
        return (
          <Link
            key={h}
            href={h}
            aria-current={active ? "page" : undefined}
            className={`relative py-1 text-small transition-colors ${active ? "font-medium text-ink" : "text-ash hover:text-ink"}`}
          >
            {l}
            {active && (
              <motion.span
                layoutId="nav-underline"
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 -bottom-0.5 h-px bg-ink"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function Header() {
  const { lines, setBagOpen } = useCart();
  const path = usePathname();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const drawerRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);

  const closeMenu = useCallback(() => setMenu(false), []);
  useDialog(menu, closeMenu, drawerRef);
  useEffect(() => setMenu(false), [path]);

  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      if (y > last && y > 240) root.dataset.nav = "hidden";
      else delete root.dataset.nav;
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      delete root.dataset.nav;
    };
  }, []);

  return (
    <>
    <p className="bg-ink px-5 py-1.5 text-center text-small text-void">
      <span className="hidden sm:inline">Preorders open, 14–21 days to Dhaka. </span>Delivery ৳80 in Dhaka, ৳150 nationwide.
    </p>
    <header className="site-header sticky top-0 z-40 border-b border-black/8 bg-void">
      <div className="shell grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label="Toggle menu"
            className="-ml-3 grid size-11 place-items-center md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${menu ? "top-[5px] rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-px w-full bg-ink transition-all duration-300 ${menu ? "top-[5px] -rotate-45" : "top-[9px]"}`} />
            </span>
          </button>
        <Suspense
          fallback={
            <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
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
        </div>

        <Link href="/" aria-label="OOTD home" className="shrink-0">
          <BrandLogo />
        </Link>

        <div className="flex items-center justify-end gap-6">
          {path !== "/shop" && (
            <Form action="/shop" className="relative hidden lg:block">
              <svg viewBox="0 0 20 20" aria-hidden className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-ash" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <circle cx="9" cy="9" r="5.5" />
                <path d="m13.2 13.2 3.8 3.8" />
              </svg>
              <input
                type="search"
                name="q"
                aria-label="Search the shop"
                placeholder="Search"
                className="min-h-11 w-40 border-b border-black/20 bg-transparent pl-6 text-small text-ink transition-[width,border-color] duration-300 ease-out placeholder:text-ash focus:w-56 focus:border-ink"
              />
            </Form>
          )}
          <Link
            href="/cart"
            data-bag
            onClick={(e) => {
              if (path === "/cart" || e.metaKey || e.ctrlKey) return;
              e.preventDefault();
              setBagOpen(true);
            }}
            aria-label={`Bag, ${n} items`}
            className="press relative inline-flex min-h-11 items-center gap-2 text-small font-medium"
          >
            <svg viewBox="0 0 20 20" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M4 6.5h12l.8 10.5H3.2zM7 6.5V5.5a3 3 0 0 1 6 0v1" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">Bag</span>
            <span key={n} className="bag-pulse grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1.5 text-[0.75rem] font-semibold tabular-nums text-void">
              <SlidingNumber value={n} />
            </span>
          </Link>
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
              className="absolute inset-x-0 top-full z-30 h-screen bg-black/40 md:hidden"
            />
            <motion.nav
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
              className="absolute inset-x-0 top-full z-40 border-b border-black/10 bg-void px-5 py-6 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {nav.map(([h, l]) => (
                  <Link key={h} href={h} onClick={closeMenu} className="py-2 text-lead font-medium text-ink">
                    {l}
                  </Link>
                ))}
                <Form action="/shop" onSubmit={closeMenu} className="mt-3">
                  <input
                    type="search"
                    name="q"
                    aria-label="Search the shop"
                    placeholder="Search the shop"
                    className="min-h-12 w-full rounded-full border border-black/15 bg-panel px-4 text-body text-ink placeholder:text-ash focus:border-ink"
                  />
                </Form>
                <div className="mt-3 flex flex-wrap gap-2 border-t border-black/8 pt-4">
                  {categories.map((c) => (
                    <Link
                      key={c}
                      href={`/shop?c=${c}`}
                      onClick={closeMenu}
                      className="rounded-full border border-black/15 px-3.5 py-1.5 text-small text-ash hover:text-ink"
                    >
                      {c}
                    </Link>
                  ))}
                </div>
                <div className="mt-4 flex gap-4 border-t border-black/8 pt-4 text-small text-ash">
                  <a href={IG} target="_blank" rel="noreferrer" className="hover:text-ink">
                    @ootd.cross_borders ↗
                  </a>
                  <a href={IG_EXTRAS} target="_blank" rel="noreferrer" className="hover:text-ink">
                    @ootd.extrass_ ↗
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}

const footerColumns: { title: string; links: [string, string][] }[] = [
  { title: "Shop", links: [["/shop", "All pieces"], ...categories.map((c): [string, string] => [`/shop?c=${c}`, c])] },
  { title: "Help", links: [["/preorder", "Preorder and sizing"], ["/cart", "Your bag"], [IG_DM, "Message us on Instagram"]] },
  { title: "OOTD", links: [["/about", "About"], ["/lookbook", "Lookbook"], [IG, "@ootd.cross_borders"], [IG_EXTRAS, "@ootd.extrass_"]] },
];

export function Footer() {
  return (
    <footer className="on-ink mt-14 bg-ink text-void md:mt-20">
      <div className="shell grid gap-10 py-12 md:py-14 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <p className="max-w-[14ch] font-display text-title">Outfit of the day, from anywhere.</p>
          <p className="mt-5 max-w-[38ch] text-body text-void/70">
            Preorder fashion for Bangladesh since 2023. Terms are confirmed with you on Instagram before anything is paid.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-body font-semibold">{col.title}</h2>
              <ul className="mt-3">
                {col.links.map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="inline-flex min-h-11 items-center text-small text-void/70 transition-colors hover:text-void"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
