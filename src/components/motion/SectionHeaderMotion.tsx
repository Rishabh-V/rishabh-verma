import { useEffect, useRef } from "react";
import { animate, inView, stagger } from "motion";

type Props = {
  kicker?: string;
  title: string;
  lead?: string;
  align?: "left" | "right";
  leadOneLine?: boolean;
};

export default function SectionHeaderMotion({
  kicker,
  title,
  lead,
  align = "left",
  leadOneLine = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = root.querySelectorAll<HTMLElement>("[data-section-part]");
    if (reduced || els.length === 0) return;

    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(18px)";
    });

    const stop = inView(
      root,
      () => {
        animate(
          els,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.7, delay: stagger(0.1, { start: 0.05 }), easing: [0.22, 1, 0.36, 1] },
        );
      },
      { margin: "-15% 0px -10% 0px", amount: 0.35 },
    );

    return () => stop();
  }, [kicker, title, lead]);

  return (
    <header
      ref={ref}
      className={`section-shell-header relative mb-10 lg:mb-12 ${
        leadOneLine ? "section-shell-header--lead-oneline max-w-none" : "max-w-[min(100%,52rem)]"
      } ${align === "right" ? "ml-auto text-right" : ""}`}
    >
      {kicker && (
        <p
          data-section-part
          className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--accent)] mb-4"
        >
          {kicker}
        </p>
      )}
      <h2
        data-section-part
        className="section-shell-header__title font-display text-[clamp(2rem,4.5vw,3.75rem)] font-semibold tracking-tight leading-[1.02]"
      >
        {title}
      </h2>
      {lead && (
        <p
          data-section-part
          className={`section-shell-header__lead mt-5 text-lg md:text-xl text-[var(--muted)] leading-relaxed text-pretty ${
            leadOneLine ? "section-shell-header__lead--oneline" : "max-w-[42rem]"
          } ${align === "right" ? "ml-auto" : ""}`}
        >
          {lead}
        </p>
      )}
    </header>
  );
}