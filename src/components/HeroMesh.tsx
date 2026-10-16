"use client";

import { useEffect, useRef } from "react";
import styles from "./Authorial.module.css";

// Deterministic geometry keeps the server render and hydration identical.
const points = Array.from({ length: 48 }, (_, i) => ({
  x: 25 + (i % 8) * 100 + Math.sin(i * 2.3) * 18,
  y: 25 + Math.floor(i / 8) * 75 + Math.cos(i * 1.7) * 18,
}));
const edges = points.flatMap((point, i) =>
  points.slice(i + 1).flatMap((other, j) =>
    Math.hypot(point.x - other.x, point.y - other.y) < 130
      ? [{ from: i, to: i + j + 1 }]
      : [],
  ),
);

export default function HeroMesh() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mesh = ref.current;
    const hero = mesh?.closest("section");
    if (!mesh || !hero) return;
    const enabled = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      mesh.style.removeProperty("--mesh-x");
      mesh.style.removeProperty("--mesh-y");
    };
    const move = (event: PointerEvent) => {
      if (!enabled.matches) return;
      const bounds = hero.getBoundingClientRect();
      x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 16;
      y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
      if (!frame) frame = requestAnimationFrame(() => {
        mesh.style.setProperty("--mesh-x", `${x}px`);
        mesh.style.setProperty("--mesh-y", `${y}px`);
        frame = 0;
      });
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    enabled.addEventListener("change", reset);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      enabled.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={ref} className={styles.mesh} aria-hidden="true">
      <svg viewBox="0 0 760 440" fill="none">
        <g className={styles.meshAmbient}>
          <g stroke="currentColor" strokeWidth="0.7">
            {edges.map(({ from, to }) => <line key={`${from}-${to}`} x1={points[from].x} y1={points[from].y} x2={points[to].x} y2={points[to].y} />)}
          </g>
          <g fill="currentColor">
            {points.map(({ x, y }, i) => <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 2.4 : 1.6} />)}
          </g>
        </g>
      </svg>
    </div>
  );
}
