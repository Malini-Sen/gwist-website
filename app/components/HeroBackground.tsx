"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isAccent: boolean;
  hasHalo: boolean;
}

const PRIMARY: [number, number, number] = [45, 212, 191]; // #2DD4BF
const ACCENT: [number, number, number] = [153, 246, 228]; // #99F6E4
const MAX_DIST = 148;
const MOUSE_DIST = 170;

function rgba(rgb: [number, number, number], a: number) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Math.min(1, Math.max(0, a))})`;
}

const HeroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = width < 640 ? 36 : 58;
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 2.0 + 2.5,
      isAccent: i % 3 === 0,
      hasHalo: i % 6 === 0,
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft atmospheric corner washes on Midnight Navy
      const g1 = ctx.createRadialGradient(
        width * 0.16,
        height * 0.22,
        10,
        width * 0.16,
        height * 0.22,
        380
      );
      g1.addColorStop(0, rgba(PRIMARY, 0.16));
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.86,
        height * 0.8,
        10,
        width * 0.86,
        height * 0.8,
        380
      );
      g2.addColorStop(0, rgba(ACCENT, 0.14));
      g2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }
      }

      // Mesh lines & interactive cursor connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < MAX_DIST) {
            const a = (1 - d / MAX_DIST) * 0.34;
            const col =
              nodes[i].isAccent || nodes[j].isAccent ? ACCENT : PRIMARY;
            ctx.strokeStyle = rgba(col, a);
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }

        if (!prefersReduced) {
          const md = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
          if (md < MOUSE_DIST) {
            const ma = (1 - md / MOUSE_DIST) * 0.68;
            ctx.strokeStyle = rgba(nodes[i].isAccent ? ACCENT : PRIMARY, ma);
            ctx.lineWidth = 1.45;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Subtle cursor anchor dot
      if (!prefersReduced && mouse.x > 0 && mouse.y > 0) {
        ctx.fillStyle = rgba(ACCENT, 0.24);
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = rgba(ACCENT, 0.9);
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes with subtle halo rings on key points
      for (const n of nodes) {
        const col = n.isAccent ? ACCENT : PRIMARY;
        if (n.hasHalo) {
          ctx.strokeStyle = rgba(col, 0.36);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 4.2, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = rgba(col, n.isAccent ? 0.84 : 0.72);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      } else {
        mouse.x = -999;
        mouse.y = -999;
      }
    };

    const handleMouseLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    window.addEventListener("resize", resize, { passive: true });
    if (!prefersReduced) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    renderFrame();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full block"
    />
  );
};

export default HeroBackground;
