import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; ox: number; oy: number; phase: number };

function readAccentRgb(): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  const probe = document.createElement("span");
  probe.style.color = raw || "#80b7ff";
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  const m = computed.match(/[\d.]+/g);
  if (!m || m.length < 3) return [128, 183, 255];
  return [Number(m[0]), Number(m[1]), Number(m[2])];
}

export default function HeroSignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const hero = canvas.closest(".hero-stage") as HTMLElement | null;
    if (!hero) return;

    const mobile = window.matchMedia("(max-width: 1023px)").matches;
    if (mobile) {
      canvas.style.display = "none";
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let pointer = { x: 0, y: 0, active: false };
    let smooth = { x: 0, y: 0 };
    let accent: [number, number, number] = [128, 183, 255];
    let running = true;
    let tick = 0;

    const buildGrid = () => {
      particles = [];
      const step = Math.max(64, Math.min(92, width / 14));
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const jitter = (row * 7 + col * 11) % 17;
          particles.push({
            ox: col * step + ((row % 2) * step) / 2,
            oy: row * step,
            x: 0,
            y: 0,
            phase: jitter * 0.4,
          });
        }
      }
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      accent = readAccentRgb();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      pointer.active = inside;
      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        hero.style.setProperty("--hero-px", `${(pointer.x / width) * 100}%`);
        hero.style.setProperty("--hero-py", `${(pointer.y / height) * 100}%`);
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      if (!running) return;
      tick += reduced ? 0.15 : 1;
      ctx.clearRect(0, 0, width, height);

      const t = tick * 0.018;
      smooth.x += (pointer.x - smooth.x) * (pointer.active ? 0.14 : 0.04);
      smooth.y += (pointer.y - smooth.y) * (pointer.active ? 0.14 : 0.04);

      if (!pointer.active) {
        smooth.x = width * (0.5 + Math.sin(t * 0.35) * 0.22);
        smooth.y = height * (0.42 + Math.cos(t * 0.28) * 0.12);
      }

      for (const p of particles) {
        const wave = Math.sin(t + p.phase) * (pointer.active ? 2.2 : 3.5);
        p.x = p.ox + wave;
        p.y = p.oy + Math.cos(t * 0.9 + p.phase) * (pointer.active ? 1.5 : 2.5);
      }

      const linkDist = pointer.active ? 118 : 86;
      const [ar, ag, ab] = accent;

      ctx.lineCap = "round";
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]!;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDist) continue;

          const midDist = Math.hypot(a.x - smooth.x, a.y - smooth.y);
          const midDist2 = Math.hypot(b.x - smooth.x, b.y - smooth.y);
          const influence = Math.max(0, 1 - Math.min(midDist, midDist2) / (pointer.active ? 220 : 160));
          if (influence < 0.08) continue;

          const alpha = (1 - dist / linkDist) * influence * (pointer.active ? 0.55 : 0.22);
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${alpha})`;
          ctx.lineWidth = pointer.active ? 1.15 : 0.75;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const p of particles) {
        const d = Math.hypot(p.x - smooth.x, p.y - smooth.y);
        const glow = Math.max(0, 1 - d / (pointer.active ? 200 : 140));
        const r = 1.1 + glow * (pointer.active ? 2.4 : 1.2);
        const alpha = 0.18 + glow * 0.65;
        ctx.fillStyle = `rgba(${ar},${ag},${ab},${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      const pulse = 0.65 + Math.sin(t * 2.2) * 0.12;
      const grad = ctx.createRadialGradient(smooth.x, smooth.y, 0, smooth.x, smooth.y, pointer.active ? 200 : 140);
      grad.addColorStop(0, `rgba(${ar},${ag},${ab},${(pointer.active ? 0.2 : 0.08) * pulse})`);
      grad.addColorStop(0.45, `rgba(${ar},${ag},${ab},${(pointer.active ? 0.06 : 0.02) * pulse})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      frameRef.current = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(hero);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    frameRef.current = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frameRef.current);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-signal-canvas pointer-events-none absolute inset-0 z-[1] h-full w-full"
      aria-hidden
    />
  );
}