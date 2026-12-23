export function flyToBag(source: Element | null | undefined) {
  const img = source?.querySelector("img");
  const bag = document.querySelector("[data-bag]");
  if (!img || !bag || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  delete document.documentElement.dataset.nav;
  const from = img.getBoundingClientRect();
  const to = bag.getBoundingClientRect();
  const clone = img.cloneNode() as HTMLImageElement;
  clone.alt = "";
  clone.setAttribute("aria-hidden", "true");
  clone.className = "";
  clone.style.cssText = `position:fixed;inset:auto;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;object-fit:cover;border-radius:12px;z-index:70;pointer-events:none`;
  document.body.append(clone);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = Math.max(to.top, 12) + to.height / 2 - (from.top + from.height / 2);
  const end = 28 / from.width;
  clone
    .animate(
      [
        { transform: "none", opacity: 1, easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.15 - 40}px) scale(0.45) rotate(-5deg)`, opacity: 1, offset: 0.45, easing: "cubic-bezier(0.4, 0, 0.3, 1)" },
        { transform: `translate(${dx}px, ${dy}px) scale(${end})`, opacity: 0.4 },
      ],
      { duration: 700 },
    )
    .finished.finally(() => clone.remove());
}
