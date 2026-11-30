/* ─────────────────────────────────────────────────────────────
   Magic: cursor trail, the "release the magic" portal and the
   scroll-driven glass-star / ribbon scenery.
   ───────────────────────────────────────────────────────────── */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const finePointer = () => window.matchMedia("(pointer: fine)").matches;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

const NIGHT_COLORS = ["#f6efc9", "#cec4ff", "#c2e9d8", "#f1c0d9", "#fff8e7"];
const DAWN_COLORS = ["#8b6fe8", "#d48aa8", "#3f9f82", "#b38a45", "#7a61d6"];
const themeColors = () =>
  document.documentElement.dataset.theme === "dawn" ? DAWN_COLORS : NIGHT_COLORS;

const sparkPath = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number) => {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const a = rot + (i * Math.PI) / 4;
    const rr = i % 2 === 0 ? r : r * 0.22;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
};

/* ── Cursor trail ──────────────────────────────────────────── */

type TrailParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  ttl: number;
  rot: number;
  vr: number;
  color: string;
};

export const initCursorTrail = () => {
  if (!finePointer() || reducedMotion()) return;

  const canvas = document.createElement("canvas");
  canvas.className = "cursor-trail";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let particles: TrailParticle[] = [];
  let raf = 0;
  let running = false;
  let last = 0;
  let lastX = 0;
  let lastY = 0;
  let hasPointer = false;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    particles = particles.filter((p) => p.life < p.ttl);
    for (const p of particles) {
      p.life += dt;
      p.x += p.vx * dt * 60;
      p.y += p.vy * dt * 60;
      p.vy += 0.0025 * dt * 60;
      p.rot += p.vr * dt;

      const k = Math.max(0, 1 - p.life / p.ttl);
      const alpha = k * k;
      const radius = p.r * (0.55 + k * 0.7);

      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 5);
      glow.addColorStop(0, `${p.color}${Math.round(Math.min(1, alpha) * 34).toString(16).padStart(2, "0")}`);
      glow.addColorStop(1, `${p.color}00`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius * 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * 1.8, p.y - p.vy * 1.8);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(0.5, radius * 0.42);
      ctx.stroke();
      sparkPath(ctx, p.x, p.y, radius, p.rot);
      ctx.fill();

      ctx.globalAlpha = Math.min(1, alpha * 1.1);
      ctx.fillStyle = "#fffdf6";
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.5, radius * 0.2), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (particles.length) {
      raf = requestAnimationFrame(frame);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  };

  const kick = () => {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const spawn = (x: number, y: number, vx: number, vy: number) => {
    if (particles.length > 240) particles.splice(0, particles.length - 200);
    particles.push({
      x: x + rand(-5, 5),
      y: y + rand(-5, 5),
      vx,
      vy,
      r: rand(0.9, 2.4),
      life: 0,
      ttl: rand(0.7, 1.25),
      rot: rand(0, Math.PI),
      vr: rand(-2.4, 2.4),
      color: pick(themeColors()),
    });
  };

  const move = (event: PointerEvent) => {
    if (!hasPointer) {
      hasPointer = true;
      lastX = event.clientX;
      lastY = event.clientY;
      return;
    }
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    const speed = Math.hypot(dx, dy);
    const count = Math.min(6, 2 + Math.floor(speed / 18));
    for (let i = 0; i < count; i += 1) {
      spawn(event.clientX, event.clientY, -dx * 0.012 + rand(-0.22, 0.22), -dy * 0.012 + rand(-0.3, 0.08));
    }
    lastX = event.clientX;
    lastY = event.clientY;
    kick();
  };

  const down = (event: PointerEvent) => {
    for (let i = 0; i < 10; i += 1) {
      const a = rand(0, Math.PI * 2);
      spawn(event.clientX, event.clientY, Math.cos(a) * rand(0.2, 0.8), Math.sin(a) * rand(0.2, 0.8) - 0.15);
    }
    kick();
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      running = false;
    }
  });
};

/* ── Glass star SVG ────────────────────────────────────────── */

type GlassTone = "lav" | "mint" | "rose";

const GLASS: Record<GlassTone, [string, string, string, string]> = {
  lav: ["#ffffff", "#e9e1ff", "#a58cff", "#5b45e0"],
  mint: ["#ffffff", "#e2fff6", "#a4e6ce", "#4cae91"],
  rose: ["#ffffff", "#ffe8f3", "#f0b6d2", "#b96b8c"],
};

let glassId = 0;

export const glassStarMarkup = (className = "", tone: GlassTone = "lav") => {
  const id = `mg-${glassId++}`;
  const [c0, c1, c2, c3] = GLASS[tone];
  return `<svg class="glass-star ${className}" viewBox="0 0 200 200" aria-hidden="true">
  <defs>
    <linearGradient id="${id}" x1="18%" y1="0%" x2="82%" y2="100%">
      <stop offset="0" stop-color="${c0}"/>
      <stop offset=".34" stop-color="${c1}"/>
      <stop offset=".7" stop-color="${c2}"/>
      <stop offset="1" stop-color="${c3}"/>
    </linearGradient>
    <radialGradient id="${id}g" cx="34%" cy="24%" r="72%">
      <stop offset="0" stop-color="#fff" stop-opacity=".95"/>
      <stop offset=".42" stop-color="${c1}" stop-opacity=".35"/>
      <stop offset="1" stop-color="${c2}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".9"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <path d="M100 4C112 66 134 88 196 100C134 112 112 134 100 196C88 134 66 112 4 100C66 88 88 66 100 4Z" fill="url(#${id})" stroke="rgba(255,255,255,.72)" stroke-width="1.4"/>
  <path d="M100 4C112 66 134 88 196 100C134 112 112 134 100 196C88 134 66 112 4 100C66 88 88 66 100 4Z" fill="url(#${id}g)" opacity=".9"/>
  <path d="M100 30C107 70 124 88 164 100C124 112 107 130 100 170" fill="none" stroke="url(#${id}h)" stroke-width="7" opacity=".55"/>
  <path d="M100 4C112 66 134 88 196 100C134 112 112 134 100 196C88 134 66 112 4 100C66 88 88 66 100 4Z" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
  <ellipse cx="74" cy="62" rx="32" ry="12" fill="#fff" opacity=".4" transform="rotate(-38 74 62)"/>
  <circle cx="138" cy="150" r="3" fill="#fff" opacity=".7"/>
  </svg>`;
};

/* ── Magic portal ──────────────────────────────────────────── */

type BurstParticle = {
  a: number;
  r: number;
  speed: number;
  size: number;
  alpha: number;
  swirl: number;
  trail: number;
  tone: number;
};

export const initMagic = (onBurst?: () => void) => {
  const button = document.querySelector<HTMLElement>("[data-magic]");
  if (!button) return;

  const burst = () => {
    if (document.querySelector(".magic-burst")) return;
    onBurst?.();
    document.body.classList.add("is-magic");
    window.setTimeout(() => document.body.classList.remove("is-magic"), 3000);

    const layer = document.createElement("div");
    layer.className = "magic-burst";
    layer.setAttribute("aria-hidden", "true");

    const stars = `
      <span class="magic-burst__star magic-burst__star--a">${glassStarMarkup("", "lav")}</span>
      <span class="magic-burst__star magic-burst__star--b">${glassStarMarkup("", "rose")}</span>
      <span class="magic-burst__star magic-burst__star--c">${glassStarMarkup("", "mint")}</span>`;

    layer.innerHTML = `
      <span class="magic-burst__flash"></span>
      <canvas class="magic-burst__canvas"></canvas>
      <svg class="magic-burst__ribbons" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="mb-r1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fdfaff"/><stop offset=".3" stop-color="#e2d8ff"/>
            <stop offset=".64" stop-color="#b7a3ff"/><stop offset="1" stop-color="#eef2ff"/>
          </linearGradient>
          <linearGradient id="mb-r2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#d9fff2"/><stop offset=".48" stop-color="#cbbdff"/>
            <stop offset="1" stop-color="#f6e7ff"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke-linecap="round">
          <path d="M-130 640C120 330 330 760 560 470S830 120 1130 300" stroke="url(#mb-r1)" stroke-width="48" opacity=".68"/>
          <path d="M-130 640C120 330 330 760 560 470S830 120 1130 300" stroke="rgba(255,255,255,.45)" stroke-width="9"/>
          <path d="M-90 930C190 700 460 660 690 370S930 70 1100 200" stroke="url(#mb-r2)" stroke-width="20" opacity=".5"/>
          <path d="M-90 930C190 700 460 660 690 370S930 70 1100 200" stroke="rgba(255,255,255,.4)" stroke-width="4"/>
        </g>
      </svg>
      <span class="magic-burst__ring"></span>
      ${stars}
      <span class="magic-burst__orb"></span>
      <span class="magic-burst__label">a little magic</span>`;

    document.body.appendChild(layer);

    const canvas = layer.querySelector<HTMLCanvasElement>(".magic-burst__canvas");
    const ctx = canvas?.getContext("2d");
    let raf = 0;
    let cleaned = false;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      cancelAnimationFrame(raf);
      layer.remove();
      document.body.classList.remove("is-magic");
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas && ctx) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (reducedMotion()) {
      if (ctx && canvas) drawPortal(ctx, width, height, 1.1, 0.85, true);
      gsap.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.to(layer, { opacity: 0, duration: 0.5, delay: 1.1, onComplete: cleanup });
      return;
    }

    const cx = width / 2;
    const cy = height * 0.47;
    const radius = Math.min(width, height) * 0.43;
    const count = 1120;
    const particles: BurstParticle[] = Array.from({ length: count }, () => {
      const ring = Math.random() < 0.27;
      return {
        a: rand(0, Math.PI * 2),
        r: ring ? radius * rand(0.84, 1) : radius * Math.pow(Math.random(), 0.7),
        speed: ring ? rand(0.015, 0.06) : rand(0.05, 0.3),
        size: ring ? rand(0.45, 1.25) : rand(0.55, 1.9),
        alpha: rand(0.35, 1),
        swirl: rand(-0.16, 0.16),
        trail: rand(0.015, 0.09),
        tone: Math.floor(rand(0, 3)),
      };
    });

    const hold = import.meta.env.DEV && new URLSearchParams(location.search).get("magic") === "hold";
    if (hold) {
      if (ctx) drawPortal(ctx, width, height, 1.15, 1, false, particles, radius);
    } else {
      const started = performance.now();
      const draw = (now: number) => {
        const t = (now - started) / 1000;
        if (ctx) drawPortal(ctx, width, height, t, 1, false, particles, radius);
        if (t < 2.35) raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    }

    const tl = gsap.timeline({
      onComplete: cleanup,
      defaults: { ease: "power3.out" },
    });
    tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0)
      .fromTo(".magic-burst__flash", { opacity: 0, scale: 0.7 }, { opacity: 0.9, scale: 1, duration: 0.5 }, 0)
      .to(".magic-burst__flash", { opacity: 0, duration: 0.8 }, 0.5)
      .fromTo(
        ".magic-burst__ribbons",
        { scale: 0.62, rotate: -28, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 1.5, ease: "expo.out" },
        0.04
      )
      .to(".magic-burst__ribbons", { scale: 1.08, rotate: 5, duration: 2.2, ease: "sine.inOut" }, 0.3)
      .fromTo(".magic-burst__ring", { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: "expo.out" }, 0.1)
      .fromTo(
        ".magic-burst__star--a",
        { scale: 0, rotate: -90, opacity: 0 },
        { scale: 1, rotate: 8, opacity: 1, duration: 1.15, ease: "back.out(1.7)" },
        0.18
      )
      .fromTo(
        ".magic-burst__star--b",
        { scale: 0, rotate: 70, opacity: 0 },
        { scale: 1, rotate: -14, opacity: 1, duration: 1, ease: "back.out(1.8)" },
        0.3
      )
      .fromTo(
        ".magic-burst__star--c",
        { scale: 0, rotate: -50, opacity: 0 },
        { scale: 1, rotate: 16, opacity: 1, duration: 0.9, ease: "back.out(1.8)" },
        0.42
      )
      .fromTo(".magic-burst__orb", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "expo.out" }, 0.3)
      .fromTo(".magic-burst__label", { opacity: 0, y: 6 }, { opacity: 0.75, y: 0, duration: 0.6 }, 0.55)
      .to(".magic-burst__star", { y: -14, duration: 1.9, ease: "sine.inOut", stagger: 0.06 }, 0.4)
      .to(".magic-burst__ring", { rotate: 80, duration: 2.2, ease: "none" }, 0.2)
      .to(layer, { opacity: 0, duration: 0.65, ease: "power2.in" }, 2.05);

    if (hold) tl.pause(1.15);
    window.setTimeout(cleanup, hold ? 60000 : 4500);
  };

  button.addEventListener("click", burst);
};

function drawPortal(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
  fadeOverride: number,
  staticFrame: boolean,
  particles: BurstParticle[] = [],
  radius = Math.min(width, height) * 0.43
) {
  ctx.clearRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height * 0.47;
  const R = radius;
  const inT = staticFrame ? 1 : Math.min(1, t / 0.3);
  const outT = staticFrame ? 1 : t > 1.8 ? Math.max(0, 1 - (t - 1.8) / 0.62) : 1;
  const fade = Math.pow(inT, 0.55) * outT * fadeOverride;

  ctx.save();
  const disk = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R);
  disk.addColorStop(0, `rgba(18, 12, 36, ${0.14 * fade})`);
  disk.addColorStop(0.68, `rgba(24, 16, 48, ${0.22 * fade})`);
  disk.addColorStop(0.94, `rgba(60, 42, 120, ${0.18 * fade})`);
  disk.addColorStop(1, "rgba(60, 42, 120, 0)");
  ctx.fillStyle = disk;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(214, 199, 255, ${0.22 * fade})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.985, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.05);
  halo.addColorStop(0, `rgba(168,148,255,${0.12 * fade})`);
  halo.addColorStop(0.45, `rgba(120,96,230,${0.07 * fade})`);
  halo.addColorStop(1, "rgba(80,60,160,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.22);
  core.addColorStop(0, `rgba(255,252,255,${0.55 * fade})`);
  core.addColorStop(0.28, `rgba(185,170,255,${0.28 * fade})`);
  core.addColorStop(1, "rgba(120,100,220,0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = `rgba(239,232,255,${0.13 * fade})`;
  ctx.lineWidth = 0.65;
  const spokes = 84;
  for (let i = 0; i < spokes; i += 1) {
    const a = (i / spokes) * Math.PI * 2 + (staticFrame ? 0 : t * 0.035);
    const bend = 0.16 + (i % 3) * 0.02;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * R * 0.055, Math.sin(a) * R * 0.055);
    ctx.quadraticCurveTo(
      Math.cos(a + bend) * R * 0.54,
      Math.sin(a + bend) * R * 0.54,
      Math.cos(a + bend * 0.5) * R,
      Math.sin(a + bend * 0.5) * R
    );
    ctx.stroke();
  }
  ctx.restore();

  const tone = ["255,250,255", "206,196,255", "194,233,216"];
  for (const p of particles) {
    const r = p.r + (staticFrame ? 0 : t * p.speed * R * 0.9);
    const a = p.a + (staticFrame ? 0 : t * p.swirl);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (x < -20 || x > width + 20 || y < -20 || y > height + 20) continue;

    const alpha = p.alpha * fade;
    const prev = Math.max(R * 0.04, r - R * p.trail);
    const px = cx + Math.cos(a) * prev;
    const py = cy + Math.sin(a) * prev;

    ctx.strokeStyle = `rgba(${tone[p.tone]},${alpha * 0.3})`;
    ctx.lineWidth = Math.max(0.4, p.size * 0.5);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(x, y);
    ctx.stroke();

    ctx.fillStyle = `rgba(${tone[p.tone]},${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fill();

    if (p.size > 1.45) {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, p.size * 8);
      glow.addColorStop(0, `rgba(${tone[p.tone]},${alpha * 0.24})`);
      glow.addColorStop(1, `rgba(${tone[p.tone]},0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, p.size * 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

/* ── Scroll scenery ────────────────────────────────────────── */

export const initScrollMagic = () => {
  document.querySelectorAll<HTMLElement>("[data-scroll-star]").forEach((star) => {
    const art = star.querySelector<HTMLElement>(".scroll-star__art");
    if (!art) return;
    gsap.fromTo(
      art,
      { scale: 0.55, rotate: -38, opacity: 0 },
      {
        scale: 1,
        rotate: 0,
        opacity: 1,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: { trigger: star, start: "top 88%", once: true },
      }
    );
    if (!reducedMotion()) {
      gsap.to(star, {
        yPercent: 16,
        rotate: 10,
        ease: "none",
        scrollTrigger: {
          trigger: star.closest("section") || star,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }
  });

  const wand = document.querySelector<HTMLElement>("[data-magic-wand]");
  if (!wand) return;

  const ribbon = wand.querySelector<SVGPathElement>(".magic-wand__ribbon");
  const shine = wand.querySelector<SVGPathElement>(".magic-wand__shine");
  const trailPath = wand.querySelector<SVGPathElement>(".magic-wand__trail");
  const stars = Array.from(wand.querySelectorAll<HTMLElement>(".wand-star"));
  const svg = wand.querySelector<SVGSVGElement>(".magic-wand__svg");
  const dotGroup = wand.querySelector<SVGGElement>(".wand-dots");
  const trailGroup = wand.querySelector<SVGGElement>(".wand-trail-stars");

  if (ribbon && dotGroup) {
    const total = ribbon.getTotalLength();
    const colors = ["#f3edff", "#c2e9d8", "#f1c0d9", "#cdbcff", "#f6efc9"];
    for (let i = 0; i < 52; i += 1) {
      const point = ribbon.getPointAtLength((i / 51) * total);
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("class", "wand-dot");
      dot.setAttribute("cx", (point.x + rand(-11, 11)).toFixed(1));
      dot.setAttribute("cy", (point.y + rand(-16, 16)).toFixed(1));
      dot.setAttribute("r", rand(0.9, 3.4).toFixed(2));
      dot.setAttribute("fill", colors[i % colors.length]);
      dot.setAttribute("opacity", "0");
      dotGroup.appendChild(dot);
    }
  }

  if (trailPath && trailGroup) {
    const total = trailPath.getTotalLength();
    const colors = ["#c2e9d8", "#f1c0d9", "#f6efc9", "#cdbcff", "#ffffff"];
    for (let i = 0; i < 48; i += 1) {
      const p = trailPath.getPointAtLength((i / 47) * total);
      const size = rand(3.5, 21);
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("class", "wand-trail-star");
      use.setAttribute("href", "#wand-spark");
      use.setAttribute("x", (p.x - size / 2 + rand(-17, 17)).toFixed(1));
      use.setAttribute("y", (p.y - size / 2 + rand(-13, 13)).toFixed(1));
      use.setAttribute("width", size.toFixed(1));
      use.setAttribute("height", size.toFixed(1));
      use.setAttribute("fill", colors[i % colors.length]);
      use.setAttribute("opacity", "0");
      trailGroup.appendChild(use);
    }
  }

  const dots = Array.from(wand.querySelectorAll<SVGCircleElement>(".wand-dot"));
  const trailStars = Array.from(wand.querySelectorAll<SVGUseElement>(".wand-trail-star"));

  if (ribbon) {
    const len = ribbon.getTotalLength();
    const drawn = len;
    gsap.set(ribbon, { strokeDasharray: `${drawn} ${len}`, strokeDashoffset: drawn });
    gsap.to(ribbon, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: wand, start: "top 92%", end: "bottom 45%", scrub: 1 },
    });
  }
  if (shine) {
    const len = shine.getTotalLength();
    const drawn = len;
    gsap.set(shine, { strokeDasharray: `${drawn} ${len}`, strokeDashoffset: drawn });
    gsap.to(shine, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: wand, start: "top 88%", end: "bottom 40%", scrub: 1 },
    });
  }

  if (stars.length) {
    if (reducedMotion()) {
      gsap.set(stars, { opacity: 1, scale: 1 });
    } else {
      gsap.fromTo(
        stars,
        { opacity: 0, scale: 0.3, rotate: -35 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1.1,
          stagger: 0.13,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: wand, start: "top 64%", toggleActions: "play none none reverse" },
        }
      );
    }
  }

  if (trailStars.length) {
    gsap.fromTo(
      trailStars,
      { opacity: 0, scale: 0.2 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.65,
        stagger: 0.018,
        ease: "power2.out",
        scrollTrigger: { trigger: wand, start: "top 58%", toggleActions: "play none none reverse" },
      }
    );
    if (!reducedMotion()) {
      gsap.to(trailStars, {
        rotate: 45,
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: wand, start: "top bottom", end: "bottom top", scrub: 1.6 },
      });
    }
  }

  dots.forEach((dot, i) => {
    gsap.fromTo(
      dot,
      { opacity: 0, scale: 0.2 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: i * 0.025,
        ease: "power2.out",
        scrollTrigger: { trigger: wand, start: "top 82%", toggleActions: "play none none reverse" },
      }
    );
  });

  if (svg && !reducedMotion()) {
    gsap.fromTo(
      svg,
      { xPercent: -3, yPercent: -3 },
      {
        xPercent: 3,
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: wand, start: "top bottom", end: "bottom top", scrub: 1.4 },
      }
    );
  }
};
