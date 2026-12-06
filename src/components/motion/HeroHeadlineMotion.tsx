import { useEffect, useRef } from "react";
import { animate, stagger } from "motion";
import { clearEntranceStyles, entranceFailsafe, useHeroEntranceMotion } from "../../utils/motionEntrance";

type Props = {
  before: string;
  accent: string;
  after: string;
  roleLine: string;
};

export default function HeroHeadlineMotion({ before, accent, after, roleLine }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const lines = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-line]"));
    const role = root.querySelector<HTMLElement>("[data-hero-role]");
    const all = role ? [...lines, role] : lines;

    if (!useHeroEntranceMotion()) {
      clearEntranceStyles(all);
      return;
    }

    lines.forEach((el) => {
      el.style.opacity = "0";
      el.style.filter = "blur(8px)";
      el.style.transform = "translateY(16px)";
    });
    if (role) {
      role.style.opacity = "0";
      role.style.transform = "translateY(10px)";
    }

    const failSafe = entranceFailsafe(all);
    const t = window.setTimeout(() => {
      void animate(
        lines,
        { opacity: [0, 1], y: [16, 0], filter: ["blur(8px)", "blur(0px)"] },
        {
          duration: 0.75,
          delay: stagger(0.1, { start: 0.1 }),
          easing: [0.22, 1, 0.36, 1],
        },
      ).finished.then(() => clearEntranceStyles(all));
      if (role) {
        void animate(role, { opacity: [0, 1], y: [10, 0] }, { duration: 0.65, delay: 0.38, easing: [0.22, 1, 0.36, 1] });
      }
    }, 60);

    return () => {
      window.clearTimeout(t);
      window.clearTimeout(failSafe);
      clearEntranceStyles(all);
    };
  }, [accent, after, before, roleLine]);

  return (
    <div ref={ref} className="hero-headline-motion">
      <h1 className="hero-title font-display text-[var(--ink)]">
        <span data-hero-line className="hero-title__line block">
          {before}
          <span className="hero-word--accent text-[var(--accent)]">{accent}</span>
        </span>
        <span data-hero-line className="hero-title__line block">
          {after}
        </span>
      </h1>
      <p data-hero-role className="hero-role font-display text-[var(--muted)]">
        {roleLine}
      </p>
    </div>
  );
}