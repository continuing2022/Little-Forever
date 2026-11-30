/* ─────────────────────────────────────────────────────────────
   Atmosphere & micro-interactions
   ───────────────────────────────────────────────────────────── */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const isFinePointer = () => window.matchMedia("(pointer: fine)").matches;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Starfield ─────────────────────────────────────────────── */

type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  twinkle: number;
  drift: number;
  depth: number;
};

export const initStarfield = (canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { setPaused: () => {}, setTheme: () => {} };

  let width = 0;
  let height = 0;
  let stars: Star[] = [];
  let raf = 0;
  let paused = false;
  let theme: "night" | "dawn" = "night";
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let last = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const build = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = clamp(Math.round((width * height) / 15000), 70, 190);
    stars = Array.from({ length: count }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 1.5,
        alpha: 0.18 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.35 + Math.random() * 1.1,
        drift: 0.008 + Math.random() * 0.022,
        depth,
      };
    });
  };

  const color = (alpha: number) =>
    theme === "night"
      ? `rgba(233, 224, 255, ${alpha})`
      : `rgba(126, 100, 180, ${alpha * 0.55})`;

  const paint = (now: number) => {
    ctx.clearRect(0, 0, width, height);
    const t = now / 1000;
    const px = width / 2 + pointerX * 18;
    const py = height / 2 + pointerY * 12;

    const dawn = theme === "dawn";
    stars.forEach((star) => {
      const flicker = star.alpha + Math.sin(t * star.twinkle + star.phase) * 0.22;
      const alpha = clamp(flicker, 0.04, 0.95);
      const radius = dawn ? star.r * 0.72 : star.r;
      const x = star.x + pointerX * (6 + star.depth * 20);
      const y = star.y + pointerY * (4 + star.depth * 14) - ((t * 5 * star.drift) % (height + 40));

      // Slow wrap for the faint vertical drift.
      const drawY = y < -20 ? y + height + 40 : y;

      if (!dawn && star.r > 1.15) {
        const glow = ctx.createRadialGradient(x, drawY, 0, x, drawY, star.r * 7);
        glow.addColorStop(0, color(alpha * 0.9));
        glow.addColorStop(0.35, color(alpha * 0.22));
        glow.addColorStop(1, color(0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, drawY, star.r * 7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = color(alpha);
      ctx.beginPath();
      ctx.arc(x, drawY, radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // A barely-there nebula that follows the pointer.
    const nebula = ctx.createRadialGradient(px, py, 0, px, py, Math.max(width, height) * 0.42);
    nebula.addColorStop(0, theme === "night" ? "rgba(143, 123, 255, 0.045)" : "rgba(143, 123, 255, 0.028)");
    nebula.addColorStop(1, "rgba(143, 123, 255, 0)");
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, width, height);
  };

  const loop = (now: number) => {
    if (paused) return;
    pointerX += (targetX - pointerX) * 0.04;
    pointerY += (targetY - pointerY) * 0.04;
    if (now - last > 1000 / 40) {
      paint(now);
      last = now;
    }
    raf = requestAnimationFrame(loop);
  };

  const start = () => {
    cancelAnimationFrame(raf);
    if (reducedMotion()) {
      paint(performance.now());
      return;
    }
    raf = requestAnimationFrame(loop);
  };

  const onResize = () => {
    build();
    if (reducedMotion()) paint(performance.now());
  };

  const onPointer = (event: PointerEvent) => {
    targetX = (event.clientX / window.innerWidth) * 2 - 1;
    targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  build();
  start();
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointer, { passive: true });

  return {
    setPaused(value: boolean) {
      paused = value;
      if (value) cancelAnimationFrame(raf);
      else start();
    },
    setTheme(next: "night" | "dawn") {
      theme = next;
      paint(performance.now());
    },
  };
};

/* ── Custom cursor ─────────────────────────────────────────── */

export const initCursor = () => {
  if (!isFinePointer()) return;

  const cursor = document.querySelector<HTMLElement>(".cursor");
  const ring = cursor?.querySelector<HTMLElement>(".cursor__ring");
  const dot = cursor?.querySelector<HTMLElement>(".cursor__dot");
  const label = cursor?.querySelector<HTMLElement>(".cursor__label");
  if (!cursor || !ring || !dot || !label) return;

  gsap.set([ring, dot, label], { xPercent: -50, yPercent: -50 });
  const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
  const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
  const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2" });
  const labelX = gsap.quickTo(label, "x", { duration: 0.35, ease: "power3" });
  const labelY = gsap.quickTo(label, "y", { duration: 0.35, ease: "power3" });

  const activate = () => document.documentElement.classList.add("cursor-active");
  const show = () => cursor.classList.add("is-visible");
  const hide = () => cursor.classList.remove("is-visible");

  const move = (event: PointerEvent) => {
    activate();
    show();
    ringX(event.clientX);
    ringY(event.clientY);
    dotX(event.clientX);
    dotY(event.clientY);
    labelX(event.clientX);
    labelY(event.clientY);
    cursor.classList.toggle("is-down", event.buttons > 0);
  };

  const interactiveSelector = "a, button, [data-cursor], .moment-card, .reason-card, .acc__trigger, input, label";

  const over = (event: PointerEvent) => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(interactiveSelector);
    if (!target) {
      cursor.classList.remove("is-hover", "has-label");
      label.textContent = "";
      return;
    }

    cursor.classList.add("is-hover");
    const text = target.dataset.cursorLabel || target.dataset.cursor || "";
    if (text) {
      label.textContent = text;
      cursor.classList.add("has-label");
    } else {
      label.textContent = "";
      cursor.classList.remove("has-label");
    }
  };

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerover", over, { passive: true });
  window.addEventListener("pointerdown", move, { passive: true });
  window.addEventListener("pointerup", move, { passive: true });
  document.addEventListener("mouseleave", hide);
  window.addEventListener("blur", hide);
};

/* ── Magnetic buttons ──────────────────────────────────────── */

export const initMagnetic = () => {
  if (!isFinePointer() || reducedMotion()) return;

  document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
    const strength = Number(el.dataset.magneticStrength || 0.26);
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.5, ease: "power3.out" });
    };
    const leave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("blur", leave);
  });
};

/* ── Tilt cards ────────────────────────────────────────────── */

export const initTilt = () => {
  if (!isFinePointer() || reducedMotion()) return;

  document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
    gsap.set(el, { transformPerspective: 900 });
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, {
        rotationY: px * 9,
        rotationX: py * -9,
        transformPerspective: 900,
        duration: 0.5,
        ease: "power2.out",
      });
    };
    const leave = () => gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.9, ease: "power3.out" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
  });
};

/* ── Magic burst ───────────────────────────────────────────── */

export const initMagic = (onBurst?: () => void) => {
  const button = document.querySelector<HTMLElement>("[data-magic]");
  if (!button) return;

  const burst = () => {
    onBurst?.();
    document.body.classList.add("is-magic");
    window.setTimeout(() => document.body.classList.remove("is-magic"), 2200);

    const rect = button.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "magic-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);

    const count = reducedMotion() ? 8 : 28;
    const colors = ["#f6efc9", "#c2e9d8", "#f1c0d9", "#cec4ff", "#fff8e7"];

    for (let i = 0; i < count; i += 1) {
      const star = document.createElement("span");
      star.className = "magic-star";
      star.textContent = i % 4 === 0 ? "✦" : "✧";
      star.style.color = colors[i % colors.length];
      star.style.fontSize = `${8 + Math.random() * 20}px`;
      layer.appendChild(star);

      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const distance = 70 + Math.random() * 260;
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      gsap.set(star, { x, y, scale: 0.2, opacity: 1, rotation: Math.random() * 180 });
      gsap.to(star, {
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance * 0.75 - 40,
        rotation: `+=${90 + Math.random() * 240}`,
        scale: 0.5 + Math.random() * 1.2,
        opacity: 0,
        duration: 1.2 + Math.random() * 0.9,
        delay: Math.random() * 0.18,
        ease: "power2.out",
      });
    }

    const ring = document.createElement("span");
    ring.className = "magic-ring";
    ring.style.left = `${rect.left + rect.width / 2}px`;
    ring.style.top = `${rect.top + rect.height / 2}px`;
    layer.appendChild(ring);
    gsap.fromTo(
      ring,
      { scale: 0.1, opacity: 0.9 },
      { scale: 5.5, opacity: 0, duration: 1.4, ease: "power2.out" }
    );

    window.setTimeout(() => layer.remove(), 2600);
  };

  button.addEventListener("click", burst);
};

/* ── Timeline hover preview ────────────────────────────────── */

export const initTimelinePreview = () => {
  if (!isFinePointer()) return;

  const timeline = document.querySelector<HTMLElement>(".timeline");
  const preview = document.querySelector<HTMLElement>("[data-timeline-preview]");
  const image = preview?.querySelector<HTMLImageElement>("img");
  if (!timeline || !preview || !image) return;

  const xTo = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3" });
  const yTo = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3" });
  gsap.set(preview, { xPercent: -50, yPercent: -60 });

  let active: HTMLElement | null = null;

  const move = (event: PointerEvent) => {
    xTo(event.clientX);
    yTo(event.clientY);
  };

  timeline.querySelectorAll<HTMLElement>("[data-timeline-row]").forEach((row) => {
    row.addEventListener("pointerenter", (event) => {
      const src = row.dataset.image;
      if (src && image.getAttribute("src") !== src) image.src = src;
      if (active !== row) {
        active = row;
        gsap.fromTo(image, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45 });
      }
      xTo(event.clientX);
      yTo(event.clientY);
      preview.classList.add("is-visible");
    });
  });

  timeline.addEventListener("pointermove", move, { passive: true });
  timeline.addEventListener("pointerleave", () => {
    preview.classList.remove("is-visible");
    active = null;
  });
};

/* ── Parallax ──────────────────────────────────────────────── */

export const initParallax = () => {
  if (reducedMotion()) return;

  document.querySelectorAll<HTMLElement>("[data-about-img]").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: img.closest(".about__frame") || img, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  });

  const stage = document.querySelector<HTMLElement>("[data-portrait-stage]");
  const inner = document.querySelector<HTMLElement>("[data-portrait-parallax]");
  if (stage && inner && isFinePointer()) {
    const xTo = gsap.quickTo(inner, "x", { duration: 1.1, ease: "power3" });
    const yTo = gsap.quickTo(inner, "y", { duration: 1.1, ease: "power3" });
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      xTo(((event.clientX - rect.left) / rect.width - 0.5) * -16);
      yTo(((event.clientY - rect.top) / rect.height - 0.5) * -14);
    });
    stage.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  }
};

/* ── Scroll reveals ────────────────────────────────────────── */

export const initReveals = () => {
  if (reducedMotion()) return;

  const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  if (items.length) {
    gsap.set(items, { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }),
    });
  }

  const titles = gsap.utils.toArray<HTMLElement>(
    ".section-title .line__in, .about__title .line__in, .letter-cta__title .line__in, .footer__title .line__in"
  );
  titles.forEach((line) => {
    gsap.set(line, { yPercent: 115 });
    ScrollTrigger.create({
      trigger: line,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(line, { yPercent: 0, duration: 1.15, ease: "expo.out" }),
    });
  });

  const fadeTitles = gsap.utils.toArray<HTMLElement>("[data-title-fade]");
  fadeTitles.forEach((el) => {
    gsap.set(el, { autoAlpha: 0, y: 24 });
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" }),
    });
  });
};
