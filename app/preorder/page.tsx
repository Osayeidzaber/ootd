"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SlidingNumber } from "@/components/ui/sliding-number";
import { Rise } from "@/components/motion";
import { IG_DM } from "@/components/chrome";

const sizeGuides = {
  Bottoms: {
    headers: ["Size", "Waist (in)", "Length (in)", "Hip (in)"],
    rows: [
      ["S / 28", "28–29", "40.5", "40"],
      ["M / 30", "30–31", "41.5", "42"],
      ["L / 32", "32–33", "42.5", "44"],
      ["XL / 34–36", "34–36", "43.0", "46"],
    ],
  },
  Jackets: {
    headers: ["Size", "Chest (in)", "Length (in)", "Shoulder (in)"],
    rows: [
      ["S", "40–42", "22.5–24", "18.0"],
      ["M", "42–44", "23.5–25", "18.8"],
      ["L", "44–46", "24.5–26", "19.5"],
    ],
  },
  Footwear: {
    headers: ["EU Size", "Foot Length", "UK", "Fit"],
    rows: [
      ["EU 39", "24.5 cm", "6", "Standard"],
      ["EU 40", "25.0 cm", "6.5", "Standard"],
      ["EU 41", "25.5 cm", "7.5", "Standard"],
      ["EU 42", "26.0 cm", "8", "Standard"],
      ["EU 43", "26.5 cm", "9", "Standard"],
      ["EU 44", "27.0 cm", "9.5", "Standard"],
    ],
  },
} as const;

type GuideKey = keyof typeof sizeGuides;

export default function PreorderPage() {
  const [zone, setZone] = useState<"dhaka" | "outside">("dhaka");
  const [guide, setGuide] = useState<GuideKey>("Bottoms");
  const activeGuide = sizeGuides[guide];

  return (
    <section className="shell pb-20 pt-12 md:pt-16">
      <div className="border-b border-black/10 pb-8">
        <h1 className="hero-title font-display text-display text-ink">Preorder &amp; sizing</h1>
        <p className="mt-4 max-w-[48ch] text-pretty text-body text-ash">
          Everything you need to know about cross-border transit into Dhaka, delivery charges, and sizing before placing your order.
        </p>
      </div>

      {/* 3-step timeline + interactive BD Delivery Estimator */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-4">
          {[
            ["01", "Select pieces & generate your slip", "Add your pieces and sizes to the bag, fill your Bangladesh delivery details, and generate a copyable Order Slip."],
            ["02", "Confirm batch terms on IG DM", "Paste your slip to @ootd.cross_borders on Instagram DM. Payment and deposit terms vary per batch and are confirmed directly before locking your slot."],
            ["03", "Air-freight & BD doorstep courier", "Allow 14–21 days for overseas inspection and air-freight into Dhaka, followed by doorstep delivery nationwide."],
          ].map(([num, title, body], i) => (
            <Rise key={num} i={i}>
              <div className="rounded-2xl border border-black/10 bg-panel p-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-small text-ash">{num}</span>
                  <div>
                    <h2 className="text-lead font-medium text-ink">{title}</h2>
                    <p className="mt-1.5 text-pretty text-small text-ash">{body}</p>
                  </div>
                </div>
              </div>
            </Rise>
          ))}
        </div>

        {/* Interactive delivery estimator */}
        <Rise i={1}>
          <div className="rounded-2xl border border-black/10 bg-panel p-6 sm:p-7">
            <h2 className="font-display text-[1.75rem] leading-tight text-ink">Delivery estimator</h2>
            <p className="mt-1 text-small text-ash">Choose your delivery zone in Bangladesh.</p>

            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-full bg-void p-1">
              {(["dhaka", "outside"] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setZone(z)}
                  className={`relative min-h-11 rounded-full text-small font-medium transition-colors ${
                    zone === z ? "text-void" : "text-ash hover:text-ink"
                  }`}
                >
                  {zone === z && (
                    <motion.span layoutId="zone-pill" transition={{ duration: 0.25 }} className="absolute inset-0 rounded-full bg-ink" />
                  )}
                  <span className="relative z-10">{z === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}</span>
                </button>
              ))}
            </div>

            <dl className="mt-6 space-y-3 border-t border-black/10 pt-5 font-mono text-small">
              <div className="flex justify-between">
                <dt className="text-ash">Cross-border transit</dt>
                <dd className="text-ink">14–21 days</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ash">Local BD courier</dt>
                <dd className="text-ink">{zone === "dhaka" ? "1–2 days" : "2–4 days"}</dd>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-3 font-semibold">
                <dt className="text-ink">Delivery fee</dt>
                <dd className="text-ink"><SlidingNumber value={zone === "dhaka" ? 80 : 150} prefix="৳" /></dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/shop"
                className="btn-slide group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-small font-medium text-void"
              >
                <span>Browse active drops</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <a
                href={IG_DM}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-5 py-2.5 text-small text-ink"
              >
                Ask @ootd.cross_borders on DM ↗
              </a>
            </div>
          </div>
        </Rise>
      </div>

      {/* Interactive Size Guide Section */}
      <div className="mt-16 rounded-2xl border border-black/10 bg-panel p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5">
          <h2 className="font-display text-[1.9rem] leading-none text-ink">Size reference</h2>
          <div className="flex rounded-full bg-void p-1 sm:gap-1.5">
            {(Object.keys(sizeGuides) as GuideKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setGuide(k)}
                className={`relative min-h-11 rounded-full px-3 text-small sm:px-4 transition-colors ${
                  guide === k ? "text-void" : "text-ash hover:text-ink"
                }`}
              >
                {guide === k && (
                  <motion.span layoutId="guide-pill" transition={{ duration: 0.25 }} className="absolute inset-0 rounded-full bg-ink" />
                )}
                <span className="relative z-10">{k}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left font-mono text-small">
            <thead>
              <tr className="border-b border-black/10 text-ash">
                {activeGuide.headers.map((h) => (
                  <th key={h} className="py-3 pr-4 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/8">
              {activeGuide.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, idx) => (
                    <td key={idx} className={`py-3 pr-4 ${idx === 0 ? "font-semibold text-ink" : "text-ash"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
