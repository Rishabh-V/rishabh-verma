import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView, stagger } from "motion";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds between each child reveal */
  staggerBy?: number;
  delay?: number;
  once?: boolean;
};

export default function RevealStagger({
  children,
  className = "",
  staggerBy = 0.07,
  delay = 0,
  once = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(root.children) as HTMLElement[];
    if (items.length === 0) return;

    if (reduced) {
      items.forEach((item) => {
        item.style.opacity = "1";
        item.style.transform = "none";
        item.style.filter = "none";
      });
      return;
    }

    items.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(36px)";
      item.style.filter = "blur(10px)";
    });

    let played = false;
    const stop = inView(
      root,
      () => {
        if (once && played) return;
        played = true;
        animate(
          items,
          { opacity: [0, 1], y: [36, 0], filter: ["blur(10px)", "blur(0px)"] },
          {
            duration: 0.9,
            delay: stagger(staggerBy, { start: delay }),
            easing: [0.22, 1, 0.36, 1],
          },
        );
      },
      { margin: "-12% 0px -8% 0px", amount: 0.15 },
    );

    return () => stop();
  }, [children, delay, once, staggerBy]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}