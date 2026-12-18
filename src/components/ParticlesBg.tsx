"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

export default function ParticlesBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = theme === "dark";
    const particleColor = isDark ? "255,255,255" : "59,130,246";
    const lineColor = isDark ? "255,255,255" : "59,130,246";
    const COUNT = 55;
    const MAX_DIST = 130;

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animId: number | null = null;
    let visible = false;
    const particles: Particle[] = [];

    function resize() {
      if (!canvas) return;
      if (canvas.width === canvas.offsetWidth && canvas.height === canvas.offsetHeight && particles.length) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      init();
      draw(false);
    }

    function init() {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * canvas!.width,
          y: Math.random() * canvas!.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.4 + 0.2,
        });
      }
    }

    function draw(mover: boolean) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        if (mover) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor},${p.opacity})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${lineColor},${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    function animar() {
      draw(true);
      animId = requestAnimationFrame(animar);
    }

    function actualizarAnimacion() {
      const activa = visible && !document.hidden && !reducirMovimiento.matches;
      if (activa && animId === null) {
        animar();
      } else if (!activa && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const observadorVisibilidad = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      actualizarAnimacion();
    });
    observadorVisibilidad.observe(canvas);
    document.addEventListener("visibilitychange", actualizarAnimacion);
    reducirMovimiento.addEventListener("change", actualizarAnimacion);

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      observer.disconnect();
      observadorVisibilidad.disconnect();
      document.removeEventListener("visibilitychange", actualizarAnimacion);
      reducirMovimiento.removeEventListener("change", actualizarAnimacion);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
