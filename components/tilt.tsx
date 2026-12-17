"use client";
import TiltedCard from "./rb/TiltedCard";

/** Product photo that tilts toward the cursor (React Bits TiltedCard); flat on touch. */
export function Tilt({ src, alt }: { src: string; alt: string }) {
  return (
    <TiltedCard imageSrc={src} altText={alt} containerHeight="100%" containerWidth="100%" imageHeight="100%" imageWidth="100%"
      rotateAmplitude={8} scaleOnHover={1.02} showTooltip={false} flipOnClick={false} radius={24} glare={0.25} />
  );
}
