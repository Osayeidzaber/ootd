"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { IG_DM, IG_EXTRAS } from "./chrome";
import { useDialog } from "./use-dialog";

type HighlightKey = "reviews" | "cross-border" | "fit-game";

type Highlight = {
  id: HighlightKey;
  title: string;
  subtitle: string;
  thumb: string;
  slides: {
    eyebrow: string;
    headline: string;
    body: string;
    meta: string;
    ctaLabel?: string;
    ctaHref?: string;
    image?: string;
  }[];
};

const highlights: Highlight[] = [
  {
    id: "reviews",
    title: "Reviews",
    subtitle: "Community feedback",
    thumb: "/products/accordion-trouser.jpg",
    slides: [
      {
        eyebrow: "COMMUNITY · DHAKA",
        headline: "Heavy drape & true-to-photo tailoring.",
        body: "Shoppers love the Accordion Woolen Trouser for its structured wool-blend weight and clean wide-leg stack over boots.",
        meta: "@ootd.cross_borders · Bottoms",
        ctaLabel: "Shop Accordion Trouser",
        ctaHref: "/product/accordion-woolen-trouser",
        image: "/products/accordion-trouser.jpg",
      },
      {
        eyebrow: "COMMUNITY · CHITTAGONG",
        headline: "Sharp Chelsea silhouettes built to stand out.",
        body: "Pointed-toe microfiber leather and brushed silver hardware with direct sizing guidance on Instagram DM.",
        meta: "@ootd.cross_borders · Footwear",
        ctaLabel: "Shop Studded Boots",
        ctaHref: "/product/studded-pointed-chelsea-boots",
        image: "/products/studded-boots.jpg",
      },
    ],
  },
  {
    id: "cross-border",
    title: "cross border",
    subtitle: "Ready to fly ✈️🇧🇩",
    thumb: "/products/cortiez-denim.jpg",
    slides: [
      {
        eyebrow: "STEP 01 · WORLDWIDE SOURCING",
        headline: "Curated globally, checked before dispatch.",
        body: "We source directly from trusted international suppliers—checking fabric weight, stitching, and hardware before packing each batch.",
        meta: "Batch QC before flight",
        image: "/products/cortiez-denim.jpg",
      },
      {
        eyebrow: "STEP 02 · READY TO FLY ✈️🇧🇩",
        headline: "Consolidated parcels flown straight to Bangladesh.",
        body: "Every batch is sealed, labeled, and air-freighted into Dhaka with local courier dispatch nationwide.",
        meta: "Est. 14–21 days total arrival",
        ctaLabel: "See how preorder works",
        ctaHref: "/#preorder",
        image: "/products/pleated-gray-trouser.jpg",
      },
    ],
  },
  {
    id: "fit-game",
    title: "Fit game",
    subtitle: "Styling & @ootd.extrass_",
    thumb: "/brand/logo.png",
    slides: [
      {
        eyebrow: "FIT GAME · ARCHIVE STYLING",
        headline: "Wide-leg tailored drape meets sharp leather hardware.",
        body: "Pair the Pleated Gray Striped Trouser with a Cropped Leather Jacket and Western Belt for our signature monochrome OOTD silhouette.",
        meta: "Styled by @ootd.cross_borders",
        ctaLabel: "Shop the look",
        ctaHref: "/shop?c=Bottoms",
        image: "/products/cropped-leather.jpg",
      },
      {
        eyebrow: "SISTER LABEL · @OOTD.EXTRASS_",
        headline: "More archive finds & daily drops on @ootd.extrass_.",
        body: "Follow our secondary page for bonus pieces, limited extras, and styling inspo.",
        meta: "Official sister handle",
        ctaLabel: "Visit @ootd.extrass_ ↗",
        ctaHref: IG_EXTRAS,
        image: "/products/leather-belt.jpg",
      },
    ],
  },
];

export function HighlightsStrip() {
  const [openId, setOpenId] = useState<HighlightKey | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const active = highlights.find((h) => h.id === openId) ?? null;
  const slide = active?.slides[slideIdx];

  const close = useCallback(() => setOpenId(null), []);
  useDialog(Boolean(openId), close, dialogRef, closeRef);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setSlideIdx((i) => Math.min(active.slides.length - 1, i + 1));
      if (e.key === "ArrowLeft") setSlideIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  const openHighlight = (id: HighlightKey) => {
    setOpenId(id);
    setSlideIdx(0);
  };

  return (
    <section id="highlights" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-16 sm:px-6">
      <div className="rounded-2xl border border-black/10 bg-panel/75 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-balance font-serif text-[2rem] leading-tight text-ink sm:text-[2.4rem]">
              Highlights from <span className="italic text-gold">@ootd.cross_borders</span>.
            </h2>
            <p className="mt-2 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ash">
              Reviews · Cross-Border Transit · Fit Game
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {highlights.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => openHighlight(h.id)}
                className="group flex flex-col items-center gap-2 text-center"
              >
                <span className="relative grid size-20 place-items-center rounded-2xl bg-gradient-to-tr from-gold via-ink/70 to-gold/40 p-[2.5px] transition-transform duration-300 group-hover:scale-105">
                  <span className="relative size-full overflow-hidden rounded-[0.9rem] border-2 border-void bg-panel">
                    <Image src={h.thumb} alt={h.title} fill sizes="80px" className="object-cover" />
                  </span>
                </span>
                <span className="font-mono text-[0.74rem] uppercase tracking-[0.12em] text-ink/90 group-hover:text-gold">
                  {h.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Story Modal with Focus Trap & Trigger Restoration */}
      <AnimatePresence>
        {active && slide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="highlight-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.25 } }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[1.5rem] border border-black/15 bg-panel shadow-deep"
            >
              {/* Progress bars with >=44px touch height (F9) */}
              <div className="flex gap-1.5 px-5 pt-1">
                {active.slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className="flex min-h-11 flex-1 items-center"
                  >
                    <span className="block h-1 w-full overflow-hidden rounded-full bg-black/12">
                      <span className={`block h-full rounded-full transition-all ${idx <= slideIdx ? "w-full bg-gold" : "w-0"}`} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between px-5 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="paper-badge grid size-9 place-items-center overflow-hidden rounded-full">
                    <Image src="/brand/logo.png" alt="OOTD" width={36} height={36} className="size-full object-cover" />
                  </span>
                  <div>
                    <p id="highlight-modal-title" className="font-mono text-[0.76rem] font-semibold text-ink">
                      {active.title}
                    </p>
                    <p className="font-mono text-[0.7rem] text-ash">{active.subtitle}</p>
                  </div>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close highlight"
                  className="grid size-11 place-items-center rounded-xl bg-black/8 text-small text-ink hover:bg-black/20"
                >
                  ✕
                </button>
              </div>

              {slide.image && (
                <div className="relative mx-5 aspect-[4/3] overflow-hidden rounded-2xl border border-black/10">
                  <Image src={slide.image} alt="" fill sizes="400px" className="object-cover" />
                  <span className="absolute left-3 top-3 rounded bg-void/85 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-gold backdrop-blur-md">
                    {slide.eyebrow}
                  </span>
                </div>
              )}

              <div className="p-5">
                <h3 className="text-balance font-serif text-[1.65rem] leading-snug text-ink">{slide.headline}</h3>
                <p className="mt-2.5 text-pretty text-small text-ink/75">{slide.body}</p>
                <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">{slide.meta}</p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/10 pt-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={slideIdx === 0}
                      onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                      className="min-h-11 rounded-xl border border-black/15 px-3.5 py-2 font-mono text-[0.74rem] disabled:opacity-35 hover:border-black/30"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => (slideIdx < active.slides.length - 1 ? setSlideIdx((i) => i + 1) : close())}
                      className="min-h-11 rounded-xl border border-black/15 px-3.5 py-2 font-mono text-[0.74rem] hover:border-black/30"
                    >
                      {slideIdx < active.slides.length - 1 ? "Next →" : "Done"}
                    </button>
                  </div>

                  {slide.ctaHref && slide.ctaLabel ? (
                    slide.ctaHref.startsWith("http") ? (
                      <a
                        href={slide.ctaHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 py-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-black/80"
                      >
                        {slide.ctaLabel}
                      </a>
                    ) : (
                      <Link
                        href={slide.ctaHref}
                        onClick={close}
                        className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 py-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-black/80"
                      >
                        {slide.ctaLabel}
                      </Link>
                    )
                  ) : (
                    <a
                      href={IG_DM}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 py-2 font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-void hover:bg-black/80"
                    >
                      DM us ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
