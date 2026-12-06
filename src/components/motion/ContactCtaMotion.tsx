import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView, stagger } from "motion";

type Props = {
  children: ReactNode;
};

export default function ContactCtaMotion({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parts = root.querySelectorAll<HTMLElement>("[data-cta-part]");
    if (reduced || parts.length === 0) return;

    parts.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
    });

    const stop = inView(
      root,
      () => {
        animate(
          parts,
          { opacity: [0, 1], y: [24, 0] },
          { duration: 0.85, delay: stagger(0.12, { start: 0.08 }), easing: [0.22, 1, 0.36, 1] },
        );
      },
      { margin: "-10% 0px", amount: 0.4 },
    );

    return () => stop();
  }, []);

  return <div ref={ref}>{children}</div>;
}