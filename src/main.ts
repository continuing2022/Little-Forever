/* ─────────────────────────────────────────────────────────────
   Little Forever — main entry
   Content lives in src/content.ts (look for the ✎ comments).
   ───────────────────────────────────────────────────────────── */

import "./styles/main.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { footer, hero, intro, site, sound, ui } from "./content";
import {
  appTemplate,
  introTemplate,
} from "./templates";
import { SoundEngine } from "./audio";
import type { SoundState } from "./audio";
import { initStory, initMoments, refreshScroll } from "./animations";
import {
  initCursor,
  initMagnetic,
  initParallax,
  initReveals,
  initStarfield,
  initTimelinePreview,
  initTilt,
} from "./effects";
import { initCursorTrail, initMagic, initScrollMagic } from "./magic";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
if (import.meta.env.DEV) {
  (window as unknown as Record<string, unknown>).__ST = ScrollTrigger;
  (window as unknown as Record<string, unknown>).__gsap = gsap;
}

/* ── Mount ─────────────────────────────────────────────────── */

const app = document.querySelector<HTMLElement>("#app");
if (!app) throw new Error("Missing #app");

app.innerHTML = `${introTemplate()}${appTemplate()}`;

const html = document.documentElement;
const body = document.body;
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

document.title = site.title;
const metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
if (metaDescription) metaDescription.content = site.description;

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── State ─────────────────────────────────────────────────── */

const state = {
  intro: true,
  menu: false,
  modal: false,
  soundPanel: false,
  motionPaused: prefersReduced || localStorage.getItem("ulu:motion") === "1",
};

const audio = new SoundEngine();

/* ── Theme ─────────────────────────────────────────────────── */

type Theme = "night" | "dawn";
const storedTheme = localStorage.getItem("ulu:theme");
let theme: Theme = storedTheme === "dawn" ? "dawn" : "night";

const themeColor = $<HTMLMetaElement>('meta[name="theme-color"]');
const starfield = initStarfield($<HTMLCanvasElement>("#starfield") as HTMLCanvasElement);

const applyTheme = (next: Theme, persist = true) => {
  theme = next;
  html.dataset.theme = next;
  if (persist) localStorage.setItem("ulu:theme", next);
  if (themeColor) themeColor.content = next === "night" ? "#130f1d" : "#f4eef8";
  starfield.setTheme(next);

  $$("[data-menu-theme]").forEach((el) => {
    el.textContent = next === "night" ? "Night" : "Dawn";
  });

  $$("[data-theme-toggle]").forEach((button) => {
    const isLights = button.hasAttribute("data-lights");
    button.setAttribute("aria-pressed", String(next === "dawn"));
    if (isLights) {
      const label = next === "night" ? hero.portrait.lightsLabel : hero.portrait.lightsLabelOn;
      button.setAttribute("aria-label", label);
      const tip = button.querySelector<HTMLElement>(".lights__tip");
      if (tip) tip.textContent = label;
    }
  });
};

applyTheme(theme, false);

$$("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", () => applyTheme(theme === "night" ? "dawn" : "night"));
});

/* ── Lenis smooth scroll ───────────────────────────────────── */

const lenis = new Lenis({
  duration: prefersReduced ? 0.4 : 1.15,
  smoothWheel: !prefersReduced,
  wheelMultiplier: 1,
  touchMultiplier: 1.25,
});

if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__lenis = lenis;
lenis.on("scroll", () => ScrollTrigger.update());
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

const canScroll = () => !state.intro && !state.menu && !state.modal;
const syncScroll = () => {
  if (canScroll()) lenis.start();
  else lenis.stop();
};

/* ── Header / scroll progress ──────────────────────────────── */

const header = $("[data-header]");
const progressBar = $("[data-scroll-progress]");

const updateHeader = () => {
  const y = window.scrollY || 0;
  header?.classList.toggle("is-scrolled", y > 40);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, y / max) : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
};

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
updateHeader();

/* ── Toast ─────────────────────────────────────────────────── */

const toast = $("[data-toast]");
let toastTimer = 0;

const showToast = (message: string, duration = 2800) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), duration);
};

/* ── Intro ─────────────────────────────────────────────────── */

const introEl = $<HTMLElement>("#intro");
const introCount = $("[data-intro-count]");
const introBars = $$("[data-intro-bar]");
let introFinished = false;

const fillIntro = () => {
  if (!introEl) return;
  introBars.forEach((bar) => bar.classList.add("is-full"));
  if (introCount) introCount.textContent = "2 / 2";
  introEl.classList.add("is-ready");
};

const prepareIntro = async () => {
  if (!introEl) return;
  introEl.classList.remove("is-ready");
  introBars.forEach((bar) => bar.classList.remove("is-full"));
  if (introCount) introCount.textContent = "0 / 2";

  const portrait = $<HTMLImageElement>("[data-portrait-img]");
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, 2600));
  const fonts = Promise.allSettled([
    document.fonts?.ready,
    portrait?.decode?.().catch(() => undefined),
  ]);

  await Promise.race([fonts, timeout]);
  fillIntro();
};

const playHeroIntro = () => {
  const lines = $$(".hero__title .line__in");
  const headerEl = $("[data-header]");

  if (prefersReduced) {
    gsap.set([...lines, ".hero__eyebrow", ".hero__lead", ".hero__cta", ".hero__foot"], {
      clearProps: "all",
    });
    if (headerEl) gsap.set(headerEl, { clearProps: "all" });
    return;
  }

  gsap.set(lines, { yPercent: 120 });
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (headerEl) tl.fromTo(headerEl, { y: -18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, 0);
  tl.to(lines, { yPercent: 0, duration: 1.25, stagger: 0.09, ease: "expo.out" }, 0.18);
  tl.fromTo(
    ".hero__eyebrow, .hero__lead, .hero__cta, .hero__foot",
    { y: 22, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 },
    0.42
  );
  tl.fromTo(
    ".portrait-stage",
    { autoAlpha: 0, scale: 0.93 },
    { autoAlpha: 1, scale: 1, duration: 1.25, ease: "expo.out" },
    0.2
  );
};

const unfold = () => {
  if (introFinished || !state.intro) return;
  introFinished = true;
  state.intro = false;
  body.classList.add("is-ready");
  introEl?.classList.add("is-opening");
  syncScroll();
  playHeroIntro();
  if (audio.state.enabled) void audio.start();

  window.setTimeout(() => {
    introEl?.classList.add("is-hidden");
    introEl?.setAttribute("aria-hidden", "true");
    updateHeader();
    ScrollTrigger.refresh();
  }, 1150);
};

introEl?.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target.closest("[data-sound-toggle]")) return;
  unfold();
});

["wheel", "touchmove"].forEach((eventName) => {
  window.addEventListener(
    eventName,
    () => {
      if (state.intro) unfold();
    },
    { passive: true }
  );
});

// Dev-only: ?preview lets headless QA skip the intro and deep-link a section.
if (import.meta.env.DEV && new URLSearchParams(location.search).has("preview")) {
  fillIntro();
  window.setTimeout(unfold, 80);
}

window.addEventListener("keydown", (event) => {
  if (state.intro && ["Enter", " ", "ArrowDown"].includes(event.key)) {
    event.preventDefault();
    unfold();
  }
});

/* ── Sound & motion ────────────────────────────────────────── */

const soundDock = $("[data-sound-dock]");
const soundPanel = $("[data-sound-panel-box]");
const musicInput = $<HTMLInputElement>("[data-music-volume]");
const effectsInput = $<HTMLInputElement>("[data-effects-volume]");
const musicOutput = $("[data-music-output]");
const effectsOutput = $("[data-effects-output]");

const syncSound = (s: SoundState) => {
  const enabled = s.enabled;
  const playing = s.playing;

  $$("[data-sound-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(enabled));
    if (button.classList.contains("sound-dock__main")) {
      button.setAttribute("aria-label", enabled ? sound.off : sound.on);
    }
  });
  $$("[data-sound-label]").forEach((el) => (el.textContent = enabled ? sound.on : sound.off));
  $$("[data-menu-sound]").forEach((el) => (el.textContent = enabled ? sound.on : sound.off));
  const introSound = $(".intro__sound strong");
  if (introSound) introSound.textContent = enabled ? sound.on : sound.off;
  $$(".bars").forEach((bars) => bars.classList.toggle("is-playing", playing));

  if (musicInput && document.activeElement !== musicInput) {
    const value = Math.round(s.music * 100);
    musicInput.value = String(value);
    if (musicOutput) musicOutput.textContent = String(value);
  }
  if (effectsInput && document.activeElement !== effectsInput) {
    const value = Math.round(s.effects * 100);
    effectsInput.value = String(value);
    if (effectsOutput) effectsOutput.textContent = String(value);
  }
};

audio.onChange(syncSound);

const handleSoundClick = () => {
  if (audio.state.enabled && !audio.state.playing) void audio.start();
  else audio.toggle();
};

$$("[data-sound-toggle]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    handleSoundClick();
  });
});

const setSoundPanel = (open: boolean) => {
  state.soundPanel = open;
  soundDock?.classList.toggle("is-open", open);
  $$("[data-sound-panel]").forEach((button) => button.setAttribute("aria-expanded", String(open)));
  soundPanel?.setAttribute("aria-hidden", String(!open));
};

$$("[data-sound-panel]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setSoundPanel(!state.soundPanel);
  });
});

musicInput?.addEventListener("input", () => {
  const value = Number(musicInput.value) / 100;
  audio.setMusic(value);
  if (musicOutput) musicOutput.textContent = musicInput.value;
});

effectsInput?.addEventListener("input", () => {
  const value = Number(effectsInput.value) / 100;
  audio.setEffects(value);
  if (effectsOutput) effectsOutput.textContent = effectsInput.value;
});

const setMotionPaused = (paused: boolean, persist = true) => {
  state.motionPaused = paused;
  html.classList.toggle("motion-paused", paused);
  if (persist) localStorage.setItem("ulu:motion", paused ? "1" : "0");
  starfield.setPaused(paused);
  $$("[data-motion-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute("aria-label", paused ? "Enable motion" : "Reduce motion");
  });
};

setMotionPaused(state.motionPaused, false);

$$("[data-motion-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    setMotionPaused(!state.motionPaused);
    audio.tick();
    showToast(state.motionPaused ? "Motion paused ✦" : "Motion resumed ✦", 1600);
  });
});

/* ── Menu ──────────────────────────────────────────────────── */

const menu = $("[data-menu]");
const menuOpen = $("[data-menu-open]");
const menuClose = $("[data-menu-close]");

const setMenu = (open: boolean) => {
  state.menu = open;
  menu?.classList.toggle("is-open", open);
  menu?.setAttribute("aria-hidden", String(!open));
  body.classList.toggle("menu-open", open);
  html.classList.toggle("menu-open", open);
  header?.classList.toggle("is-menu-open", open);
  menuOpen?.setAttribute("aria-expanded", String(open));
  syncScroll();
  if (open) menuClose?.focus({ preventScroll: true });
};

menuOpen?.addEventListener("click", () => setMenu(true));
menuClose?.addEventListener("click", () => setMenu(false));
menu?.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target.classList.contains("menu__bg") || target.closest("[data-menu-close]")) setMenu(false);
});

/* ── Letter modal ──────────────────────────────────────────── */

const modal = $<HTMLElement>("[data-modal]");
const modalDialog = $<HTMLElement>(".modal__dialog");
const modalBody = $("[data-letter-body]");
if (modalBody) modalBody.setAttribute("data-lenis-prevent", "");

let focusBeforeModal: HTMLElement | null = null;

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

const setModal = (open: boolean) => {
  if (!modal) return;
  state.modal = open;
  modal.classList.toggle("is-open", open);
  modal.setAttribute("aria-hidden", String(!open));
  body.classList.toggle("is-locked", open);
  if (open) {
    focusBeforeModal = document.activeElement as HTMLElement;
    setSoundPanel(false);
    setMenu(false);
    syncScroll();
    window.setTimeout(() => {
      const focusables = modal.querySelectorAll<HTMLElement>(focusableSelector);
      (focusables[0] || modalDialog)?.focus({ preventScroll: true });
    }, 80);
  } else {
    syncScroll();
    focusBeforeModal?.focus({ preventScroll: true });
  }
};

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const opener = target.closest<HTMLElement>("[data-letter-open]");
  if (opener) {
    event.preventDefault();
    setModal(true);
    return;
  }
  if (target.closest("[data-modal-close]")) setModal(false);
});

modal?.addEventListener("keydown", (event) => {
  if (event.key !== "Tab" || !modal.classList.contains("is-open")) return;
  const focusables = Array.from(modal.querySelectorAll<HTMLElement>(focusableSelector)).filter(
    (el) => el.offsetParent !== null
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ── Accordion ─────────────────────────────────────────────── */

$$("[data-acc-item]").forEach((item) => {
  const trigger = $<HTMLButtonElement>(".acc__trigger", item);
  const panel = $<HTMLElement>(".acc__panel", item);
  if (!trigger || !panel) return;

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");
    $$("[data-acc-item]").forEach((other) => {
      other.classList.remove("is-open");
      $(".acc__trigger", other)?.setAttribute("aria-expanded", "false");
      const otherPanel = $<HTMLElement>(".acc__panel", other);
      if (otherPanel) otherPanel.inert = true;
    });
    if (!isOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      panel.inert = false;
    }
    audio.tick();
  });
});

/* ── Copy / secret / scroll-top ────────────────────────────── */

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
};

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;

  const copyButton = target.closest<HTMLElement>("[data-copy]");
  if (copyButton) {
    const value = copyButton.dataset.copy || "";
    void copyText(value).then((ok) => showToast(ok ? ui.copied : value));
    return;
  }

  if (target.closest("[data-secret]")) {
    const secret = footer.secrets[Math.floor(Math.random() * footer.secrets.length)];
    void copyText(secret).then((ok) => showToast(ok ? secret : `${secret}`, 4600));
    audio.tick();
    return;
  }

  if (target.closest("[data-scroll-top]")) {
    lenis.scrollTo(0, { duration: 1.4 });
  }
});

/* ── Anchors ───────────────────────────────────────────────── */

const scrollToHash = (hash: string) => {
  if (hash === "#top" || hash === "#story") {
    lenis.scrollTo(0, { duration: 1.3 });
    return;
  }
  const target = document.querySelector<HTMLElement>(hash);
  if (target) {
    lenis.scrollTo(target, { duration: 1.35, offset: -88 });
  }
};

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!anchor) return;
  const href = anchor.getAttribute("href") || "";

  if (href === "#sound" || anchor.hasAttribute("data-sound-open")) {
    event.preventDefault();
    setSoundPanel(true);
    return;
  }
  if (href.length < 2) return;

  event.preventDefault();
  if (state.menu) {
    setMenu(false);
    window.setTimeout(() => scrollToHash(href), 380);
  } else {
    scrollToHash(href);
  }
});

/* ── Replay intro ──────────────────────────────────────────── */

const replay = $("[data-replay]");

replay?.addEventListener("click", () => {
  setMenu(false);
  setModal(false);
  setSoundPanel(false);
  lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
  state.intro = true;
  introFinished = false;
  body.classList.remove("is-ready");
  introEl?.classList.remove("is-hidden", "is-opening");
  introEl?.removeAttribute("aria-hidden");
  lenis.stop();
  ScrollTrigger.refresh();
  void prepareIntro();
  audio.tick();
});

/* ── Escape ────────────────────────────────────────────────── */

window.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.modal) setModal(false);
  else if (state.menu) setMenu(false);
  else if (state.soundPanel) setSoundPanel(false);
});

/* ── Click outside the sound panel ─────────────────────────── */

document.addEventListener("pointerdown", (event) => {
  if (!state.soundPanel) return;
  const target = event.target as Node;
  if (soundDock?.contains(target) || (target as HTMLElement).closest?.("[data-sound-open]")) return;
  setSoundPanel(false);
});

/* ── Micro-interactions ────────────────────────────────────── */

initCursor();
initCursorTrail();
initMagnetic();
initTilt();
initMagic(() => {
  audio.chime();
  showToast(ui.magic, 3200);
});
initTimelinePreview();
initScrollMagic();
initParallax();
initReveals();

/* ── Scroll choreography ───────────────────────────────────── */

initStory();
initMoments();

void prepareIntro();

if (state.motionPaused) setMotionPaused(true, false);

// Dev-only helper for deterministic screenshots: ?preview=1&scroll=4200
if (import.meta.env.DEV) {
  const qs = new URLSearchParams(location.search);
  const target = Number(qs.get("scroll") || 0);
  const section = qs.get("section");
  if (qs.get("magic") === "hold") {
    window.setTimeout(() => document.querySelector<HTMLElement>("[data-magic]")?.click(), 1000);
  }
  if (qs.get("trail") === "1") {
    let step = 0;
    window.setInterval(() => {
      const t = (step += 0.22);
      const x = innerWidth * 0.42 + Math.cos(t) * innerWidth * 0.18 + Math.sin(t * 2) * 46;
      const y = innerHeight * 0.5 + Math.sin(t) * innerHeight * 0.16;
      for (let k = 0; k < 2; k += 1) {
        window.dispatchEvent(
          new PointerEvent("pointermove", { clientX: x + k * 2, clientY: y, bubbles: true, pointerType: "mouse" })
        );
      }
    }, 30);
  }
  if (target > 0) {
    window.setTimeout(() => lenis.scrollTo(target, { immediate: true, force: true }), 1600);
  }
  if (section) {
    window.setTimeout(() => {
      const el = document.getElementById(section);
      if (!el) return;
      ScrollTrigger.refresh();
      lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY, { immediate: true, force: true });
      $("[data-header]")?.classList.remove("is-hidden");
    }, 2200);
  }
}

/* Refresh once every asset has settled, so pins measure correctly. */
window.addEventListener("load", () => {
  void refreshScroll();
  updateHeader();
});
