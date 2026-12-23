import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="on-ink relative isolate flex h-[calc(100svh-6.1rem)] max-h-[54rem] min-h-[32rem] items-end overflow-hidden bg-ink text-void md:items-center">
      <Image
        src="/brand/scene.jpg"
        alt="Model in a long wool coat and pleated wide-leg trousers against a concrete wall"
        fill
        priority
       
        sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
        className="hero-photo -z-10 object-cover object-[78%_50%] md:object-[70%_30%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-transparent md:bg-gradient-to-r md:from-black/60 md:via-black/20" />
      <div className="shell pb-10 md:pb-0">
        <h1 className="hero-title max-w-[13ch] font-display text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.015em]">
          Worldwide fashion, landed in Bangladesh.
        </h1>
        <p className="mt-4 max-w-[38ch] text-pretty text-body text-void/85 md:mt-5 md:text-lead">
          Preorder trousers, denim, leather and boots. We fly them to Dhaka.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-8">
          <Link href="/shop" className="press inline-flex min-h-13 items-center whitespace-nowrap rounded-full bg-void px-8 text-body font-semibold text-ink hover:bg-white">
            Shop all pieces
          </Link>
          <Link href="/preorder" className="inline-flex min-h-11 items-center whitespace-nowrap text-body font-medium underline underline-offset-4">
            How preorder works
          </Link>
        </div>
      </div>
    </section>
  );
}
