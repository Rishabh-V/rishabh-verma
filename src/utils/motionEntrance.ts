/** Desktop-only entrance motion; mobile stays readable without waiting on hydration. */
export function useHeroEntranceMotion(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.matchMedia("(max-width: 1023px)").matches) return false;
  return true;
}

export function clearEntranceStyles(elements: Iterable<HTMLElement>) {
  for (const el of elements) {
    el.style.opacity = "";
    el.style.filter = "";
    el.style.transform = "";
  }
}

export function entranceFailsafe(elements: HTMLElement[], ms = 2400): number {
  return window.setTimeout(() => clearEntranceStyles(elements), ms);
}