"use client";

import { useEffect, useRef } from "react";

type Bottle = {
  x: number;
  y: number;
  scale: number;
  speed: number;
  angle: number;
  phase: number;
  tone: "clear" | "blue" | "amber";
};

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
};

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let bottles: Bottle[] = [];
    let particles: Particle[] = [];
    let rafId = 0;

    const roundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const makeGradient = (tone: Bottle["tone"], x: number, y: number, h: number) => {
      const gradient = ctx.createLinearGradient(x, y, x, y + h);
      if (tone === "blue") {
        gradient.addColorStop(0, "rgba(132, 204, 255, 0.38)");
        gradient.addColorStop(1, "rgba(37, 99, 235, 0.1)");
      } else if (tone === "amber") {
        gradient.addColorStop(0, "rgba(245, 158, 11, 0.4)");
        gradient.addColorStop(1, "rgba(251, 191, 36, 0.1)");
      } else {
        gradient.addColorStop(0, "rgba(220, 252, 231, 0.34)");
        gradient.addColorStop(1, "rgba(125, 211, 252, 0.1)");
      }
      return gradient;
    };

    const createScene = () => {
      const bottleCount = Math.max(8, Math.floor(width / 130));
      bottles = Array.from({ length: bottleCount }, (_, index) => ({
        x: (index / bottleCount) * width + Math.random() * 110,
        y: height * (0.14 + Math.random() * 0.72),
        scale: 0.58 + Math.random() * 0.76,
        speed: 0.08 + Math.random() * 0.18,
        angle: -0.18 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
        tone: Math.random() > 0.72 ? "blue" : Math.random() > 0.52 ? "amber" : "clear",
      }));

      particles = Array.from({ length: 64 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.4 + Math.random() * 4.8,
        speed: 0.18 + Math.random() * 0.7,
        alpha: 0.14 + Math.random() * 0.32,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createScene();
    };

    const drawBottle = (bottle: Bottle, time: number) => {
      const bob = Math.sin(time * 0.0012 + bottle.phase) * 10;
      const bodyW = 72 * bottle.scale;
      const bodyH = 178 * bottle.scale;
      const neckW = 30 * bottle.scale;
      const neckH = 46 * bottle.scale;
      const capH = 14 * bottle.scale;

      ctx.save();
      ctx.translate(bottle.x, bottle.y + bob);
      ctx.rotate(bottle.angle + Math.sin(time * 0.0007 + bottle.phase) * 0.045);
      ctx.globalAlpha = 0.48;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.68)";
      ctx.lineWidth = Math.max(1, 1.7 * bottle.scale);
      ctx.fillStyle = makeGradient(bottle.tone, -bodyW / 2, -bodyH / 2, bodyH);

      roundedRect(-neckW / 2, -bodyH / 2 - neckH + 8, neckW, neckH, 7 * bottle.scale);
      ctx.fill();
      ctx.stroke();

      roundedRect(-bodyW / 2, -bodyH / 2, bodyW, bodyH, 19 * bottle.scale);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "rgba(235, 251, 255, 0.82)";
      roundedRect(-neckW * 0.67, -bodyH / 2 - neckH - capH + 9, neckW * 1.34, capH, 4);
      ctx.fill();

      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
      ctx.lineWidth = Math.max(1, 2.4 * bottle.scale);
      ctx.beginPath();
      ctx.moveTo(-bodyW * 0.26, -bodyH * 0.38);
      ctx.bezierCurveTo(-bodyW * 0.36, -bodyH * 0.05, -bodyW * 0.3, bodyH * 0.18, -bodyW * 0.24, bodyH * 0.38);
      ctx.stroke();
      ctx.restore();
    };

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += Math.sin(time * 0.001 + particle.radius) * 0.12;
        if (particle.y < -16) {
          particle.y = height + 16;
          particle.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 255, 239, ${particle.alpha})`;
        ctx.fill();
      });

      bottles.forEach((bottle) => {
        bottle.x += bottle.speed;
        if (bottle.x > width + 100) bottle.x = -100;
        drawBottle(bottle, time);
      });

      if (!reducedMotion) rafId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas className="heroCanvas" ref={canvasRef} aria-hidden="true" />;
}
