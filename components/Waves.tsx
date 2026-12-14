"use client";
import { useEffect, useRef } from "react";

/** Original particle artwork: "tangle" (noise), "flow" (order), "scatter" (lift-off). */
export default function Waves({ variant = "flow", className = "" }: { variant?: "tangle" | "flow" | "scatter"; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!;
    let raf = 0, t = 0, visible = true;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio, 2);
      if (c.width !== w * d) { c.width = w * d; c.height = h * d; }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); x.fillStyle = "#e9e9e4";
      const lines = 72;
      for (let l = 0; l < lines; l++) {
        const k = l / lines;
        for (let px = 0; px < w; px += 2) {
          const u = px / w;
          let y = h / 2 + Math.sin(u * 7 + t + k * 4) * h * 0.18 * Math.sin(k * 3 + u * 3) + (k - 0.5) * h * 0.5 * Math.abs(Math.cos(u * 4.2 + t * 0.4));
          if (variant === "tangle") y += Math.sin(u * 31 + l * 9 + t * 2) * h * 0.07 + Math.cos(u * 17 + l * 3) * h * 0.09;
          if (variant === "scatter") y = h * 0.55 + (k - 0.5) * h * 1.1 * u + Math.sin(u * 5 + t + k * 2) * h * 0.12 * (1 - u * 0.5) - u * u * h * 0.12;
          if (variant === "scatter" && u > 0.6 && (px * 7 + l * 13) % 29 > 4) continue;
          x.globalAlpha = 0.1 + 0.5 * Math.abs(Math.sin(u * 3 + k * 5));
          x.fillRect(px, y, 1.1, 1.1);
        }
      }
      if (variant === "scatter") { x.globalAlpha = 0.5; for (let i = 0; i < 24; i++) { const px = w * (0.55 + ((i * 37) % 45) / 100), py = h * (((i * 53) % 90) / 100 + 0.05); x.fillRect(px - 3, py, 7, 1); x.fillRect(px, py - 3, 1, 7); } }
    };
    const loop = () => { if (visible) { t += 0.006; draw(); } raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(c);
    if (still) draw(); else loop();
    addEventListener("resize", draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", draw); };
  }, [variant]);
  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} />;
}
