import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView } from "motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function MotionReveal({ children, className = "", delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.filter = "blur(8px)";

    const stop = inView(
      el,
      () => {
        animate(
          el,
          {
            opacity: [0, 1],
            transform: ["translateY(24px)", "translateY(0)"],
            filter: ["blur(8px)", "blur(0px)"],
          },
          { duration: 0.8, delay, easing: [0.22, 1, 0.36, 1] },
        );
      },
      { margin: "-10% 0px -10% 0px", amount: 0.3 }
    );

    return () => stop();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
