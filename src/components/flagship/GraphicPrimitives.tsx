"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Shared GSAP + ScrollTrigger hook for Volume X Graphic Flagships.
 * Honors `prefers-reduced-motion: reduce` automatically via `gsap.matchMedia()`.
 */
export function useFlagshipScroll(scopeRef: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 768px)",
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);
          const isDesktop = Boolean(context.conditions?.desktop);

          if (reduceMotion) return;

          // Subtle hero reveal
          const heroEls = gsap.utils.toArray<HTMLElement>("[data-hero-stagger]");
          if (heroEls.length > 0) {
            gsap.from(heroEls, {
              y: 26,
              autoAlpha: 0,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            });
          }

          // Clip-path + scale scroll image reveals
          const revealImgs = gsap.utils.toArray<HTMLElement>("[data-reveal-img]");
          revealImgs.forEach((el) => {
            gsap.fromTo(
              el,
              {
                clipPath: "inset(10% 0% 0% 0%)",
                scale: 1.07,
                autoAlpha: 0.72,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                autoAlpha: 1,
                duration: 0.95,
                ease: "power3.out",
                clearProps: "clipPath,transform",
                scrollTrigger: {
                  trigger: el,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          });

          // Scrubbed parallax depth on desktop hero/editorial media
          if (isDesktop) {
            const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-parallax]");
            parallaxEls.forEach((el) => {
              const amount = Number(el.dataset.parallax ?? "8");
              gsap.fromTo(
                el,
                { yPercent: -amount * 0.5 },
                {
                  yPercent: amount * 0.5,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.8,
                  },
                },
              );
            });
          }

          // Staggered editorial blocks
          const groups = gsap.utils.toArray<HTMLElement>("[data-stagger-group]");
          groups.forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
            if (items.length === 0) return;
            gsap.from(items, {
              y: 24,
              autoAlpha: 0,
              duration: 0.75,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: group,
                start: "top 84%",
                once: true,
              },
            });
          });
        },
        scopeRef,
      );

      return () => mm.revert();
    },
    { scope: scopeRef },
  );
}

/**
 * Analog 35mm fine film grain overlay using pure inline SVG turbulence.
 */
export function FilmGrainOverlay({ opacity = 0.055 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 mix-blend-overlay"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

/**
 * Radiating halftone dot-matrix halo for editorial circular portraits (Everwell-inspired).
 */
export function HalftoneBurst({
  color = "#e0bc9e",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  const rings = 9;
  const dots: Array<{ x: number; y: number; r: number; o: number }> = [];
  for (let ring = 0; ring < rings; ring++) {
    const radius = 92 + ring * 17;
    const count = 28 + ring * 8;
    const dotRadius = Math.max(0.9, 3.1 - ring * 0.25);
    const opacity = Math.max(0.12, 0.82 - ring * 0.08);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + ring * 0.14;
      dots.push({
        x: 240 + Math.cos(angle) * radius,
        y: 240 + Math.sin(angle) * radius,
        r: dotRadius,
        o: opacity,
      });
    }
  }

  return (
    <svg
      viewBox="0 0 480 480"
      aria-hidden="true"
      className={className}
    >
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.x.toFixed(1)}
          cy={d.y.toFixed(1)}
          r={d.r.toFixed(2)}
          fill={color}
          fillOpacity={d.o.toFixed(2)}
        />
      ))}
    </svg>
  );
}

/**
 * Interactive warped acid-lime & charcoal fluid shader band (Obys-inspired finale).
 * Uses GPU-lightweight 2D canvas harmonic plasma field with pointer displacement.
 */
export function AcidFluidShaderBand({
  monogram = "KS",
  subtitle = "",
}: {
  monogram?: string;
  subtitle?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(320, Math.floor(rect.width * scale));
      canvas.height = Math.max(220, Math.floor(rect.height * scale));
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.06;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.06;

      ctx.fillStyle = "#090b08";
      ctx.fillRect(0, 0, w, h);

      // Flowing warped acid-lime ribbons
      const ribbonCount = 14;
      for (let i = 0; i < ribbonCount; i++) {
        const ratio = i / ribbonCount;
        ctx.beginPath();
        const baseY = h * (0.1 + ratio * 0.82);
        for (let x = 0; x <= w; x += 18) {
          const nx = x / w;
          const dist = Math.hypot(nx - pointerRef.current.x, ratio - pointerRef.current.y);
          const warp = Math.exp(-dist * 3.2) * 58 * (pointerRef.current.y - 0.5);
          const wave =
            Math.sin(nx * 5.2 + t * 1.15 + i * 0.65) * 34 +
            Math.cos(nx * 9.4 - t * 0.8 + i * 0.35) * 16 +
            warp;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.22 + (i % 3) * 0.22;
        ctx.strokeStyle =
          i % 4 === 0
            ? `rgba(185, 255, 59, ${alpha})`
            : i % 2 === 0
              ? `rgba(142, 232, 34, ${alpha * 0.85})`
              : `rgba(52, 74, 34, ${alpha * 0.9})`;
        ctx.lineWidth = Math.max(14, (h / ribbonCount) * 0.95);
        ctx.stroke();
      }

      // Luminous radial bloom tracking cursor
      const gx = pointerRef.current.x * w;
      const gy = pointerRef.current.y * h;
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, w * 0.42);
      grad.addColorStop(0, "rgba(202, 255, 77, 0.34)");
      grad.addColorStop(0.55, "rgba(185, 255, 59, 0.08)");
      grad.addColorStop(1, "rgba(9, 11, 8, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (!reduced) {
        t += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.tx = (e.clientX - rect.left) / rect.width;
        pointerRef.current.ty = (e.clientY - rect.top) / rect.height;
      }}
      className="relative overflow-hidden border-t border-white/15 bg-[#090b08]"
    >
      <canvas
        ref={canvasRef}
        className="block h-[280px] w-full sm:h-[360px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center mix-blend-difference">
        <span
          dir="ltr"
          className="font-display-marine select-none text-[clamp(4.5rem,18vw,14rem)] font-extrabold leading-none tracking-[-0.06em] text-[#b9ff3b]"
        >
          {monogram}
        </span>
        {subtitle && (
          <p className="mt-2 font-mono-telemetry text-xs tracking-widest text-white/90 sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
