import { useEffect, useRef, type ReactNode } from "react";
import { animate, stagger } from "motion";
import { clearEntranceStyles, entranceFailsafe, useHeroEntranceMotion } from "../../utils/motionEntrance";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Staggers hero copy blocks after headline island mounts */
export default function HeroChoreography({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const parts = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-part]"));
    if (parts.length === 0) return;

    if (!useHeroEntranceMotion()) {
      clearEntranceStyles(parts);
      return;
    }

    parts.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
    });

    const failSafe = entranceFailsafe(parts);
    const t = window.setTimeout(() => {
      void animate(
        parts,
        { opacity: [0, 1], y: [16, 0] },
        { duration: 0.8, delay: stagger(0.09, { start: 0.35 }), easing: [0.22, 1, 0.36, 1] },
      ).finished.then(() => clearEntranceStyles(parts));
    }, 80);

    return () => {
      window.clearTimeout(t);
      window.clearTimeout(failSafe);
      clearEntranceStyles(parts);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}