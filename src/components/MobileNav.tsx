import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { animate, stagger } from "motion";
import { withBase } from "../utils/paths";

type NavItem = { href: string; label: string };

type Props = {
  items: readonly NavItem[];
  currentPath: string;
};

export default function MobileNav({ items, currentPath }: Props) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const labelId = useId();

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const isActive = (href: string) =>
    currentPath === href || (href !== "/" && currentPath.startsWith(href));

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(t);
    };
  }, [open, close]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = panel.querySelectorAll<HTMLElement>(".mobile-nav__link");
    const cta = panel.querySelector<HTMLElement>(".mobile-nav__cta");
    if (reduced) return;

    panel.style.transform = "translateX(100%)";
    links.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateX(12px)";
    });
    if (cta) {
      cta.style.opacity = "0";
      cta.style.transform = "translateY(8px)";
    }

    animate(panel, { x: ["100%", "0%"] }, { duration: 0.42, easing: [0.22, 1, 0.36, 1] });
    animate(
      links,
      { opacity: [0, 1], x: [12, 0] },
      { duration: 0.38, delay: stagger(0.04, { start: 0.08 }), easing: [0.22, 1, 0.36, 1] },
    );
    if (cta) {
      animate(cta, { opacity: [0, 1], y: [8, 0] }, { duration: 0.4, delay: 0.28, easing: [0.22, 1, 0.36, 1] });
    }
  }, [open]);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    trigger.style.opacity = "0";
    trigger.style.transform = "scale(0.92)";
    const t = window.setTimeout(() => {
      animate(trigger, { opacity: [0, 1], scale: [0.92, 1] }, { duration: 0.4, delay: 0.2, easing: [0.22, 1, 0.36, 1] });
    }, 20);
    return () => window.clearTimeout(t);
  }, []);

  const onTriggerMove = (event: MouseEvent<HTMLButtonElement>) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.05)`;
  };

  const onTriggerLeave = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.style.transform = "";
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="mobile-nav__trigger lg:hidden inline-flex items-center justify-center rounded-full border border-[var(--border)] p-2.5 text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition"
        aria-expanded={open}
        aria-controls={labelId}
        onClick={() => setOpen((v) => !v)}
        onMouseMove={onTriggerMove}
        onMouseLeave={onTriggerLeave}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <button
            type="button"
            className="absolute inset-0 bg-[var(--color-midnight)]/70 backdrop-blur-sm"
            aria-label="Close menu overlay"
            onClick={close}
          />
          <div
            ref={panelRef}
            id={labelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-nav__panel absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-[var(--border)] bg-[var(--bg)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">Navigate</p>
              <button
                type="button"
                className="rounded-full px-3 py-1 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
                onClick={close}
              >
                Close
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile main">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={close}
                      className={`mobile-nav__link block rounded-2xl px-4 py-3 text-base font-medium transition ${
                        isActive(item.href)
                          ? "bg-[var(--surface-elevated)] text-[var(--accent)] ring-1 ring-[color-mix(in_srgb,var(--accent)_25%,var(--border))]"
                          : "text-[var(--ink)] hover:bg-[var(--surface)]"
                      }`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-[var(--border)] p-5">
              <a
                href={withBase("/contact/")}
                onClick={close}
                className="mobile-nav__cta flex w-full items-center justify-center rounded-full bg-[var(--accent)] py-3 text-sm font-semibold text-[var(--color-midnight)] shadow-[0_8px_24px_color-mix(in_srgb,var(--accent)_28%,transparent)]"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}