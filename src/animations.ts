/* ─────────────────────────────────────────────────────────────
   Scroll choreography: pinned story, horizontal moments,
   progress indicators.
   ───────────────────────────────────────────────────────────── */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");
const get = <T extends Element>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);

/* ── Pinned three-chapter story ────────────────────────────── */

export const initStory = () => {
  const story = get<HTMLElement>("#story");
  const pin = get<HTMLElement>("[data-story-pin]");
  if (!story || !pin) return;

  const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]", story);
  const progress = gsap.utils.toArray<HTMLElement>("[data-progress-item]", story);
  const heroCopy = get<HTMLElement>(".hero__copy", story);
  const heroFoot = get<HTMLElement>(".hero__foot", story);
  const portrait = get<HTMLElement>("[data-portrait-stage]", story);
  const bgs = gsap.utils.toArray<HTMLElement>(".story__bg", story);

  const setChapterState = (active: number) => {
    progress.forEach((item, i) => item.classList.toggle("is-active", i === active));
    chapters.forEach((chapter, i) => chapter.classList.toggle("is-active", i === active));
  };

  const mm = gsap.matchMedia();

  mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
    story.classList.remove("story-static");
    gsap.set(chapters, { autoAlpha: 0, y: 64 });
    gsap.set(bgs[0], { opacity: 1 });
    gsap.set(bgs.slice(1), { opacity: 0 });
    setChapterState(0);

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: {
        trigger: story,
        start: "top top",
        end: "+=320%",
        pin,
        pinSpacing: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (self.progress < 0.3) setChapterState(0);
          else if (self.progress < 0.68) setChapterState(1);
          else setChapterState(2);
        },
      },
    });

    // Hero lets go.
    if (heroCopy) tl.to(heroCopy, { autoAlpha: 0, y: -40, duration: 0.14 }, 0.02);
    if (heroFoot) tl.to(heroFoot, { autoAlpha: 0, duration: 0.1 }, 0.02);

    // Portrait slides left and grows a little, like the reference.
    if (portrait) {
      tl.to(
        portrait,
        {
          x: () => -window.innerWidth * 0.33,
          scale: 1.07,
          rotation: -3,
          duration: 0.22,
          ease: "power2.inOut",
        },
        0.02
      );
      tl.to(
        portrait,
        {
          x: () => -window.innerWidth * 0.36,
          scale: 1.13,
          rotation: -5,
          duration: 0.3,
        },
        0.42
      );
    }

    // Background mood shifts.
    if (bgs[0] && bgs[1]) tl.to(bgs[0], { opacity: 0, duration: 0.18 }, 0.18).to(bgs[1], { opacity: 1, duration: 0.18 }, 0.18);
    if (bgs[1] && bgs[2]) tl.to(bgs[1], { opacity: 0, duration: 0.2 }, 0.64).to(bgs[2], { opacity: 1, duration: 0.2 }, 0.64);

    const chapterIn = (el: HTMLElement, at: number) =>
      tl.to(el, { autoAlpha: 1, y: 0, duration: 0.14, ease: "power3.out" }, at);
    const chapterOut = (el: HTMLElement, at: number) =>
      tl.to(el, { autoAlpha: 0, y: -48, duration: 0.1, ease: "power2.in" }, at);

    if (chapters[0]) {
      chapterIn(chapters[0], 0.13);
      chapterOut(chapters[0], 0.38);
    }
    if (chapters[1]) {
      chapterIn(chapters[1], 0.46);
      chapterOut(chapters[1], 0.7);
    }
    if (chapters[2]) {
      chapterIn(chapters[2], 0.76);
    }

    // Reveal the chapter title lines while their chapter enters.
    gsap.utils.toArray<HTMLElement>(".chapter__title .line__in", story).forEach((line) => {
      gsap.set(line, { yPercent: 118 });
      const chapter = line.closest<HTMLElement>("[data-chapter]");
      const index = chapters.indexOf(chapter as HTMLElement);
      const at = index === 0 ? 0.15 : index === 1 ? 0.48 : 0.78;
      tl.to(line, { yPercent: 0, duration: 0.16, ease: "expo.out" }, at);
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set(chapters, { clearProps: "all" });
      gsap.set(bgs, { clearProps: "all" });
      if (portrait) gsap.set(portrait, { clearProps: "all" });
      if (heroCopy) gsap.set(heroCopy, { clearProps: "all" });
      if (heroFoot) gsap.set(heroFoot, { clearProps: "all" });
      story.classList.remove("story-static");
    };
  });

  // Mobile / reduced motion: no pin, chapters are normal sections.
  mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => {
    story.classList.add("story-static");
    gsap.set(chapters, { clearProps: "all" });
    chapters.forEach((chapter) => chapter.classList.add("is-active"));
    setChapterState(0);
    return () => {
      story.classList.remove("story-static");
      chapters.forEach((chapter) => chapter.classList.remove("is-active"));
    };
  });
};

/* ── Horizontal moments rail ───────────────────────────────── */

export const initMoments = () => {
  const section = get<HTMLElement>("#moments");
  const viewport = get<HTMLElement>("[data-moments-viewport]");
  const track = get<HTMLElement>("[data-moments-track]");
  if (!section || !viewport || !track) return;

  const cards = gsap.utils.toArray<HTMLElement>(".moment-card", track);
  const current = get<HTMLElement>("[data-moments-current]");
  const bar = get<HTMLElement>("[data-moments-progress]");

  const setProgress = (progress: number) => {
    const p = Math.min(1, Math.max(0, progress));
    const index = Math.min(cards.length - 1, Math.round(p * (cards.length - 1)));
    if (current) current.textContent = pad(index + 1);
    if (bar) gsap.set(bar, { scaleX: Math.max(0.02, p) });
  };

  const mm = gsap.matchMedia();

  mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
    section.classList.add("is-horizontal");
    const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

    if (distance() < 10) {
      section.classList.remove("is-horizontal");
      return;
    }

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: viewport,
        start: "top top",
        end: () => `+=${distance() + window.innerHeight * 0.2}`,
        pin: viewport,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => setProgress(self.progress),
      },
    });

    setProgress(0);

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
      section.classList.remove("is-horizontal");
    };
  });

  // Native scroll on small screens, but still update the HUD if it is visible.
  mm.add("(max-width: 900px)", () => {
    // The viewport (not the track) is the native horizontal scroller here.
    const onScroll = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      setProgress(max > 0 ? viewport.scrollLeft / max : 0);
    };
    viewport.addEventListener("scroll", onScroll, { passive: true });
    setProgress(0);
    return () => viewport.removeEventListener("scroll", onScroll);
  });
};

/* ── Refresh after fonts / images settle ───────────────────── */

export const refreshScroll = async () => {
  try {
    await document.fonts.ready;
  } catch {
    /* older browsers */
  }

  const images = Array.from(document.images).filter((img) => !img.complete);
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        })
    )
  );

  ScrollTrigger.refresh();
};
