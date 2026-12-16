"use client";
import { useEffect, useRef } from "react";

export type Variant = "tangle" | "flow" | "scatter" | "bloom";

/** Original strand artwork: many fine, overlapping lines. Deterministic, so it looks the same on every load. */
function strand(variant: Variant, k: number, i: number, u: number, t: number, h: number) {
  const s = Math.sin, c = Math.cos;
  if (variant === "tangle") return h * (0.34 + 0.34 * u + (k - 0.5) * (0.75 - u * 0.35))
    + s(u * 9 + t + i * 0.37) * h * 0.09 + s(u * 23 - t + i * 1.7) * h * 0.045 + c(u * 4 + k * 9 + t) * h * 0.1;
  if (variant === "scatter") return h * (0.72 - u * 0.25) + (k - 0.5) * h * (0.12 + u * u * 1.15) + s(u * 6 + t + k * 3) * h * 0.11 * (1 - u * 0.4) - u * u * h * 0.08;
  if (variant === "bloom") { const pinch = 0.06 + Math.abs(u - 0.48) * 1.5; return h / 2 + (k - 0.5) * h * pinch * (0.8 + 0.3 * s(u * 5 + k * 6)) + s(u * 8 + t + k * 2.5) * h * 0.14 * (0.6 + 0.4 / (1 + Math.exp((u - 0.48) * 14))); }
  return h * 0.62 + s(u * 7.5 + t + k * 2.2) * h * (0.3 - k * 0.14) + (k - 0.5) * h * 0.42 * c(u * 3.1 + t * 0.5);
}

export default function Waves({ variant = "flow", className = "" }: { variant?: Variant; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, x = canvas.getContext("2d")!;
    let raf = 0, t = 0, last = 0, visible = true;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = w * d; canvas.height = h * d; }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
      x.strokeStyle = x.fillStyle = "#eeede6"; x.lineWidth = 0.55;
      const n = 90;
      for (let i = 0; i < n; i++) {
        const k = i / n;
        x.globalAlpha = 0.13 + 0.42 * Math.abs(Math.sin(k * 11 + 1)) ** 3;
        x.setLineDash(i % 6 === 0 ? [1, 3] : []);
        x.beginPath();
        const stop = variant === "scatter" ? w * (0.6 + 0.35 * Math.abs(Math.sin(i * 2.3))) : w;
        for (let px = 0; px <= stop; px += 4) {
          const y = strand(variant, k, i, px / w, t, h);
          if (px) x.lineTo(px, y); else x.moveTo(px, y);
        }
        x.stroke();
        x.globalAlpha = 0.7;
        for (let j = 0; j < 4; j++) { const px = w * (((i * 61 + j * 263) % 997) / 997); if (px < stop) x.fillRect(px, strand(variant, k, i, px / w, t, h) + ((i + j) % 5) - 2, 1, 1); }
      }
      if (variant === "scatter" || variant === "bloom") {
        x.globalAlpha = 0.6;
        for (let i = 0; i < 26; i++) { const px = w * (0.58 + ((i * 37) % 41) / 100), py = h * (((i * 53) % 88) / 100 + 0.06); x.fillRect(px - 3.5, py, 8, 0.8); x.fillRect(px + 0.1, py - 3.5, 0.8, 8); }
      }
    };
    const loop = (now: number) => { if (visible && now - last > 40) { last = now; t += 0.012; draw(); } raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
    const ro = new ResizeObserver(draw); ro.observe(canvas);
    if (!still) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [variant]);
  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} />;
}
