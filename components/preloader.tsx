"use client";
import { useEffect } from "react";
import { READY } from "./motion";

/** Immediately signals READY on mount so visitors from Instagram bio never wait behind a blocking splash curtain. */
export function Preloader() {
  useEffect(() => {
    window.__ootdReady = true;
    dispatchEvent(new Event(READY));
  }, []);
  return null;
}
