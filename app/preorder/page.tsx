import type { Metadata } from "next";
import Link from "next/link";
import { CrossBorderSteps } from "@/components/cross-border-steps";
import { HighlightsStrip } from "@/components/highlights";
import { Heading, Rise } from "@/components/motion";
import { IG_DM } from "@/components/chrome";

export const metadata: Metadata = { title: "Preorder — OOTD Cross Borders" };

const faq: [string, string][] = [
  ["Do I pay on this website?", "No. Your bag generates an order slip; payment and batch terms are confirmed in Instagram DM before your slot is locked."],
  ["How long does it take?", "Typically 14–21 days from confirmation to Dhaka, then 1–4 days by local courier."],
  ["What if it doesn't fit?", "Send your height, weight and usual size in DM before ordering and we'll match the piece's measurements for you."],
  ["Delivery charges?", "৳80 inside Dhaka, ৳150 anywhere else in Bangladesh."],
];

export default function Preorder() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6 md:pt-16">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">Preorder guide</p>
        <h1 className="mt-2 font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
          <Heading text="From anywhere, to your door." />
        </h1>
      </section>

      <CrossBorderSteps />
      <HighlightsStrip />

      <section className="mx-auto max-w-6xl px-5 pt-20 sm:px-6">
        <h2 className="border-b border-black/10 pb-4 font-serif text-[clamp(1.85rem,3.4vw,2.6rem)] tracking-[-0.02em] text-ink">
          <Heading text="Questions" />
        </h2>
        <div className="divide-y divide-black/10 border-b border-black/10">
          {faq.map(([q, a], i) => (
            <Rise key={q} i={i}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-body font-medium text-ink">
                  {q}
                  <span aria-hidden className="text-ash transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2.5 max-w-[60ch] text-pretty text-small text-ash">{a}</p>
              </details>
            </Rise>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/shop" className="btn-slide group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 py-3 text-small font-medium text-void">
            <span>Start shopping</span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <a href={IG_DM} target="_blank" rel="noreferrer" className="btn-outline inline-flex min-h-12 items-center rounded-full border border-black/15 bg-panel px-6 py-3 text-small font-medium text-ink">
            Ask in DM ↗
          </a>
        </div>
      </section>
    </>
  );
}
