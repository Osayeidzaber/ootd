"use client";
import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import SplitText from "./rb/SplitText";
import ScrollVelocity from "./rb/ScrollVelocity";
import CountUpRB from "./rb/CountUp";
import ClickSpark from "./rb/ClickSpark";
import GlareHover from "./rb/GlareHover";

export const READY = "ootd:ready";
declare global {
  interface Window {
    __ootdReady?: boolean;
  }
}

export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__ootdReady) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    addEventListener(READY, on);
    return () => removeEventListener(READY, on);
  }, []);
  return ready;
}

/** Hero display headline: characters rise smoothly out of a mask (React Bits SplitText). */
export function Title({ text, className = "", align = "left" }: { text: string; className?: string; align?: "left" | "center" }) {
  return (
    <SplitText
      text={text}
      tag="h1"
      splitType="chars"
      mask
      trigger="load"
      delay={35}
      duration={0.85}
      ease="expo.out"
      from={{ yPercent: 108 }}
      to={{ yPercent: 0 }}
      textAlign={align}
      className={className}
    />
  );
}

/** Section heading: words rise out of a mask as it scrolls into view. */
export function Heading({ text, className = "" }: { text: string; className?: string }) {
  return (
    <SplitText
      text={text}
      tag="span"
      splitType="words"
      mask
      trigger="view"
      delay={50}
      duration={0.75}
      ease="expo.out"
      from={{ yPercent: 105 }}
      to={{ yPercent: 0 }}
      textAlign="left"
      className={`!inline-block ${className}`}
    />
  );
}

export const Count = ({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) => (
  <CountUpRB to={to} decimals={decimals} suffix={suffix} duration={1.4} trigger="view" mode="roll" className="tabular-nums" />
);

/** Rises in once when scrolled into view: transform + opacity only, capped stagger. */
export function Rise({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 3) * 0.05 }}
    >
      {children}
    </motion.div>
  );
}

/** Kinetic ink + outline band that accelerates with scroll (React Bits ScrollVelocity). */
export function Velocity({ rows }: { rows: string[] }) {
  return (
    <div className="border-y border-black/10 bg-panel py-4 text-ink" aria-label={rows.join(", ")}>
      <div aria-hidden>
        <ScrollVelocity
          texts={rows}
          velocity={48}
          numCopies={4}
          pauseOnHover
          outlineAlternate
          fadeEdges
          className="px-4 font-serif text-[clamp(2rem,5.5vw,4.25rem)] uppercase tracking-[-0.02em]"
          scrollerClassName="scroller"
        />
      </div>
    </div>
  );
}

/** Subtle monochrome click sparks across the storefront (React Bits ClickSpark). */
export function Sparks({ children }: { children: ReactNode }) {
  return (
    <ClickSpark sparkColor="#111111" sparkSize={7} sparkRadius={14} sparkCount={6} duration={320}>
      {children}
    </ClickSpark>
  );
}

/** Subtle editorial sheen sweep on hover (React Bits GlareHover). */
export function Glare({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <GlareHover
      width="100%"
      height="100%"
      background="transparent"
      borderRadius="inherit"
      borderColor="transparent"
      glareColor="#ffffff"
      glareOpacity={0.26}
      glareSize={260}
      transitionDuration={600}
      className={className}
    >
      {children}
    </GlareHover>
  );
}
