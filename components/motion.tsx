"use client";
import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import SplitText from "./rb/SplitText";
import CountUpRB from "./rb/CountUp";
import ClickSpark from "./rb/ClickSpark";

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

/** Image panel uncovered by a wipe from the bottom, once, as it scrolls into view. */
export function Wipe({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="size-full"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
      >
        {children}
      </motion.div>
    </motion.div>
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
