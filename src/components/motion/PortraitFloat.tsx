import { useEffect, useRef, type ReactNode } from "react";
import { animate } from "motion";
import { clearEntranceStyles, useHeroEntranceMotion } from "../../utils/motionEntrance";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function PortraitFloat({ children, className = "" }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const entranceRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    const entranceEl = entranceRef.current;
    const parallax = parallaxRef.current;
    if (!scrollEl || !entranceEl || !parallax) return;

    const allowEntrance = useHeroEntranceMotion();

    if (!allowEntrance) {
      clearEntranceStyles([entranceEl]);
      scrollEl.style.transform = "";
    } else {
      entranceEl.style.opacity = "0";
      entranceEl.style.transform = "translateY(32px) scale(0.97)";
      void animate(
        entranceEl,
        { opacity: [0, 1], y: [32, 0], scale: [0.97, 1] },
        { duration: 1, delay: 0.2, easing: [0.22, 1, 0.36, 1] },
      ).finished.then(() => clearEntranceStyles([entranceEl]));
    }

    if (!allowEntrance) return;

    const onMove = (e: PointerEvent) => {
      if (window.matchMedia("(max-width: 1023px)").matches) return;
      const rect = parallax.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
      parallax.style.transform = `translate(${dx * 8}px, ${dy * 5}px)`;
    };

    const onScroll = () => {
      if (window.matchMedia("(max-width: 1023px)").matches) {
        scrollEl.style.transform = "";
        return;
      }
      const hero = scrollEl.closest(".hero-stage");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.65)));
      scrollEl.style.transform = `translateY(${progress * 20}px)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={scrollRef} className={className}>
      <div ref={entranceRef}>
        <div ref={parallaxRef} className="transition-transform duration-200 ease-out will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}