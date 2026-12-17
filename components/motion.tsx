"use client";
import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import CountUpRB from "./rb/CountUp";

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

export const Count = ({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) => (
  <CountUpRB to={to} decimals={decimals} suffix={suffix} duration={1.4} trigger="view" mode="roll" className="tabular-nums" />
);

/** Rises in once when scrolled into view: transform + opacity only, so it stays smooth. */
export function Rise({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.06 }}
    >
      {children}
    </motion.div>
  );
}
