import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Role } from "../data/career";
import { companyMarks } from "../data/companyMarks";

type Props = {
  roles: Role[];
  compact?: boolean;
  /** Tighter layout for About embed — keeps highlights */
  dense?: boolean;
};

export default function CareerTimeline({ roles, compact = false, dense = false }: Props) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const role = roles[active] ?? roles[0];

  const onKeyNav = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, roles.length - 1));
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
      }
    },
    [roles.length],
  );

  if (!role) return null;

  return (
    <div
      className={`grid ${dense ? "gap-5" : "gap-8"} ${compact ? "lg:grid-cols-[1fr_1.1fr]" : "lg:grid-cols-[minmax(0,280px)_1fr]"}`}
      onKeyDown={onKeyNav}
    >
      <ol className={`flex flex-col ${dense ? "gap-1.5" : "gap-2"}`} role="tablist" aria-label="Career timeline">
        {roles.map((r, i) => {
          const selected = i === active;
          const mark = companyMarks[r.company];
          return (
            <li key={r.company} role="presentation">
              <motion.button
                type="button"
                role="tab"
                id={`career-tab-${i}`}
                aria-selected={selected}
                aria-controls={`career-panel-${i}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                whileHover={reduceMotion ? undefined : { scale: 1.02, x: 4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className={`group flex w-full items-center gap-3 rounded-2xl border text-left transition ${
                  dense ? "px-3 py-2.5" : "px-4 py-4"
                } ${
                  selected
                    ? "border-[var(--accent)] bg-[var(--surface-elevated)] shadow-[0_12px_40px_-20px_var(--hero-glow)]"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]/50"
                }`}
              >
                {mark ? (
                  <img
                    src={mark.icon}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 object-contain"
                  />
                ) : (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-xs font-bold ring-1 ring-[var(--border)]">
                    {r.company[0]}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span
                    className={`font-display font-semibold tracking-tight group-hover:text-[var(--accent)] transition block ${
                      dense ? "text-base" : "text-lg"
                    }`}
                  >
                    {r.company}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    {r.period}
                  </span>
                </span>
              </motion.button>
            </li>
          );
        })}
      </ol>

      <motion.div
        key={role.company}
        role="tabpanel"
        id={`career-panel-${active}`}
        aria-labelledby={`career-tab-${active}`}
        initial={reduceMotion ? false : { opacity: 0, y: 20, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: reduceMotion ? 0 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`rounded-3xl border border-[var(--border)] bg-[var(--surface)]/40 ${
          dense ? "p-4 lg:p-5" : "p-6 lg:p-8"
        }`}
      >
        <div className="flex items-center gap-4">
          {companyMarks[role.company] ? (
            <img
              src={companyMarks[role.company].icon}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 object-contain"
            />
          ) : null}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">Chapter</p>
            <h3
              className={`mt-1 font-display font-semibold tracking-tight ${
                dense ? "text-2xl" : "text-3xl"
              }`}
            >
              {role.company}
            </h3>
          </div>
        </div>
        <p className="mt-2 font-mono text-sm text-[var(--muted)]">
          {role.title} · {role.period}
          {role.location ? ` · ${role.location}` : ""}
        </p>
        <p className={`${dense ? "mt-4" : "mt-6"} text-[var(--muted)] leading-relaxed text-sm`}>
          {role.summary}
        </p>
        {!compact && (
          <ul
            className={`${dense ? "mt-4 space-y-1.5 pt-4" : "mt-6 space-y-2 pt-6"} border-t border-[var(--border)]`}
          >
            {role.highlights.map((h) => (
              <li key={h} className="text-sm text-[var(--ink)] pl-4 border-l border-[var(--accent)]/40">
                {h}
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  );
}