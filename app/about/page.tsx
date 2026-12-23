import Link from "next/link";
import Image from "next/image";
import { Count, Rise } from "@/components/motion";
import { IG, IG_DM, IG_EXTRAS } from "@/components/chrome";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — OOTD Cross Borders" };

export default function AboutPage() {
  return (
    <section className="shell pb-20 pt-12 md:pt-16">
      <div className="grid items-center gap-10 border-b border-black/10 pb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <Image src="/brand/logo-mark.png" alt="OOTD" width={104} height={44} className="h-8 w-auto object-contain" />
          <h1 className="mt-6 hero-title font-display text-display text-ink">Bringing worldwide fashion to Bangladesh.</h1>
          <p className="mt-5 max-w-[46ch] text-pretty text-body text-ash">
            Founded in 2023, OOTD Cross Borders (Outfit Of The Day 🇧🇩) curates structured wide-leg trousers, embroidered raw denim, cropped leather outerwear, and sharp Chelsea boots from international ateliers — delivered to Dhaka and across Bangladesh on preorder.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="btn-slide group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-small font-medium text-void"
            >
              <span>Shop archive</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={IG}
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex min-h-12 items-center rounded-full border border-black/15 bg-panel px-6 py-3 text-small text-ink"
            >
              @ootd.cross_borders ↗
            </a>
          </div>
        </div>

        <Rise>
          <div className="grid grid-cols-2 gap-3.5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-black/10 bg-panel">
              <Image src="/products/pleated-gray-trouser.jpg" alt="OOTD curated tailoring" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-black/10 bg-panel">
              <Image src="/products/studded-boots.jpg" alt="OOTD curated footwear" fill sizes="25vw" className="object-cover" />
            </div>
          </div>
        </Rise>
      </div>

      {/* Animated CountUp brand metrics */}
      <div className="mt-12 grid grid-cols-3 gap-4 rounded-2xl border border-black/10 bg-panel p-6 text-center sm:p-10">
        <div>
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-none text-ink">
            <Count to={16.1} suffix="K" decimals={1} />
          </p>
          <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">IG Followers</p>
        </div>
        <div>
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-none text-ink">
            <Count to={116} suffix="+" />
          </p>
          <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">Curated Drops</p>
        </div>
        <div>
          <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-none text-ink">
            <Count to={2023} />
          </p>
          <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash">Established</p>
        </div>
      </div>

      {/* Two Instagram handles card */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Rise>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-panel p-5 sm:p-7">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">Main Page</p>
              <h2 className="mt-2 font-display text-[1.75rem] leading-none text-ink sm:text-[2rem]">@ootd.cross_borders</h2>
              <p className="mt-3 text-small text-ash">
                Main preorder batches, customer reviews, parcel dispatches, and sizing DMs.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={IG}
                target="_blank"
                rel="noreferrer"
                className="btn-slide inline-flex min-h-11 items-center rounded-full bg-ink px-5 py-2 text-small font-medium text-void"
              >
                Follow ↗
              </a>
              <a
                href={IG_DM}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex min-h-11 items-center rounded-full border border-black/15 px-5 py-2 text-small text-ink"
              >
                Send DM ↗
              </a>
            </div>
          </div>
        </Rise>

        <Rise i={1}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-panel p-5 sm:p-7">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">Sister Page</p>
              <h2 className="mt-2 font-display text-[1.75rem] leading-none text-ink sm:text-[2rem]">@ootd.extrass_</h2>
              <p className="mt-3 text-small text-ash">
                Bonus drops, accessories, daily styling inspiration, and extra archive pieces.
              </p>
            </div>
            <div className="mt-6">
              <a
                href={IG_EXTRAS}
                target="_blank"
                rel="noreferrer"
                className="btn-outline inline-flex min-h-11 items-center rounded-full border border-black/15 px-5 py-2 text-small text-ink"
              >
                Explore @ootd.extrass_ ↗
              </a>
            </div>
          </div>
        </Rise>
      </div>
    </section>
  );
}
