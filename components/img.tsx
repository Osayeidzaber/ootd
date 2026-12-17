"use client";
import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/** next/image with a skeleton until loaded and a clean branded fallback if a slow network drops the image. */
export function Img({ className = "", alt = "", ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-raise p-4 text-center">
        <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ash">{alt || "Image unavailable"}</span>
      </span>
    );
  }

  return (
    <>
      {!loaded && <span aria-hidden className="skeleton absolute inset-0" />}
      <Image
        {...props}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
