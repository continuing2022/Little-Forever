import {
  site,
  nav,
  intro,
  hero,
  story,
  manifesto,
  ribbon,
  moments,
  milestones,
  about,
  reasons,
  notes,
  letter,
  footer,
  sound,
  ui,
} from "./content";
import { glassStarMarkup } from "./magic";

/* ── little helpers ─────────────────────────────────────────── */

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const star = (cls = "star") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.9 7.2 4.8 11.1 12 12-7.2.9-11.1 4.8-12 12-.9-7.2-4.8-11.1-12-12C7.2 11.1 11.1 7.2 12 0Z" fill="currentColor"/></svg>`;

const arrow = (cls = "ico-arrow") =>
  `<svg class="${cls}" viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 13.5 13.5 4.5M6 4.5h7.5V12" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const plus = () =>
  `<svg class="ico-plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`;

const speaker = () =>
  `<svg class="ico-speaker" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3l4.2-3.4v11.8L8 14.5H5z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><path class="wave wave-1" d="M15.4 9.2a4 4 0 0 1 0 5.6" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path class="wave wave-2" d="M17.8 7a7.4 7.4 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>`;

const pauseIcon = (paused: boolean) =>
  paused
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6v12M15.5 6v12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

const bulb = () =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.5h6M10 20h4M12 3.2a5.6 5.6 0 0 1 3.2 10.2c-.5.4-.8.9-.8 1.5H9.6c0-.6-.3-1.1-.8-1.5A5.6 5.6 0 0 1 12 3.2Z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`;

const starLine = (count = 3) =>
  Array.from({ length: count }, () => star("mini-star")).join("");

/* ── magic scenery ─────────────────────────────────────────── */

const scrollStarTrail = () => {
  let seed = 13;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const palette = ["mint", "rose", "lav", "cream"];
  return Array.from({ length: 16 }, (_, i) => {
    const x = 4 + i * 5.7 + rnd() * 2.4;
    const y = 6 + i * 4.4 + Math.sin(i * 0.62) * 24 + rnd() * 4;
    return `<i class="scroll-star__spark scroll-star__spark--${palette[i % palette.length]}" style="--x:${x.toFixed(
      1
    )}%;--y:${y.toFixed(1)}%;--d:${(i * 0.11).toFixed(2)}s">${star(
      "scroll-star__spark-svg"
    )}</i>`;
  }).join("");
};

const scrollStarTemplate = (variant = "letter", tone: "lav" | "mint" | "rose" = "lav") => `
<div class="scroll-star scroll-star--${variant}" data-scroll-star aria-hidden="true">
  <span class="scroll-star__ring"></span>
  <span class="scroll-star__art">${glassStarMarkup("scroll-star__glass", tone)}</span>
  <span class="scroll-star__trail">${scrollStarTrail()}</span>
</div>`;

export const magicWandTemplate = () => {
  const d =
    "M-120 400C180 180 420 160 640 300C800 410 900 420 1000 330C1080 255 1120 150 1200 170C1280 190 1310 300 1260 380C1215 450 1130 440 1100 380";
  const trail = "M980 260C1060 300 1140 350 1200 420C1250 480 1300 530 1430 565";
  const fold =
    "M1198 166C1306 190 1340 315 1284 398C1244 458 1164 464 1112 420C1174 402 1220 352 1232 292C1244 236 1224 190 1198 166Z";
  const foldEdge = "M1198 166C1306 190 1340 315 1284 398";
  return `
<section class="magic-wand" id="magic-wand" data-magic-wand aria-hidden="true">
  <div class="magic-wand__stage">
    <svg class="magic-wand__svg" viewBox="0 0 1600 520" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="wand-ribbon-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#8f7bff" stop-opacity=".06"/>
          <stop offset=".18" stop-color="#b6a4ff"/>
          <stop offset=".38" stop-color="#efe8ff"/>
          <stop offset=".58" stop-color="#f8f4ff"/>
          <stop offset=".76" stop-color="#c2e9d8"/>
          <stop offset=".9" stop-color="#b6a4ff"/>
          <stop offset="1" stop-color="#8f7bff" stop-opacity=".05"/>
        </linearGradient>
        <linearGradient id="wand-fold-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6b55c9"/>
          <stop offset=".55" stop-color="#a68ff0"/>
          <stop offset="1" stop-color="#e8ddff"/>
        </linearGradient>
        <linearGradient id="wand-shine-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".32" stop-color="#fff" stop-opacity=".8"/>
          <stop offset=".62" stop-color="#fff" stop-opacity=".55"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <symbol id="wand-spark" viewBox="-10 -10 20 20">
          <path d="M0-10C1.1-3.6 3.6-1.1 10 0C3.6 1.1 1.1 3.6 0 10C-1.1 3.6-3.6 1.1-10 0C-3.6-1.1-1.1-3.6 0-10Z"/>
        </symbol>
      </defs>
      <path class="magic-wand__halo" d="${d}"/>
      <path class="magic-wand__ribbon" d="${d}"/>
      <path class="magic-wand__shine" d="${d}"/>
      <path class="magic-wand__fold" d="${fold}"/>
      <path class="magic-wand__fold-edge" d="${foldEdge}"/>
      <path class="magic-wand__trail" d="${trail}"/>
      <g class="wand-dots"></g>
      <g class="wand-trail-stars"></g>
    </svg>
    <span class="wand-star wand-star--1">${glassStarMarkup("", "lav")}</span>
    <span class="wand-star wand-star--2">${glassStarMarkup("", "mint")}</span>
    <span class="wand-star wand-star--3">${glassStarMarkup("", "rose")}</span>
    <p class="magic-wand__label"><span class="dot"></span><span>Scroll to draw a little magic</span><i></i></p>
  </div>
</section>`;
};

/* ── intro ──────────────────────────────────────────────────── */

function introStars(count = 34) {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, (_, i) => {
    const size = 4 + rnd() * 12;
    const palette = ["lav", "mint", "white", "rose"];
    const color = palette[Math.floor(rnd() * palette.length)];
    return `<span class="intro__star intro__star--${color}" style="left:${(rnd() * 96 + 2).toFixed(
      2
    )}%;top:${(rnd() * 92 + 3).toFixed(2)}%;width:${size.toFixed(2)}px;height:${size.toFixed(
      2
    )}px;--delay:${(-rnd() * 6).toFixed(2)}s;--dur:${(3.4 + rnd() * 4).toFixed(
      2
    )}s;--drift:${(rnd() * 20 - 10).toFixed(1)}px">${star("intro__star-svg")}</span>`;
  }).join("");
}

export const introTemplate = () => `
<div class="intro" id="intro" aria-label="Intro">
  <div class="intro__cosmos" aria-hidden="true">
    <span class="intro__orb"></span>
    <span class="intro__orbit intro__orbit--1"></span>
    <span class="intro__orbit intro__orbit--2"></span>
    <span class="intro__orbit intro__orbit--3"></span>
    <div class="intro__stars">${introStars()}</div>
    <span class="intro__haze"></span>
  </div>
  <div class="intro__grid">
    <div class="intro__top">
      <span class="intro__brand">${esc(site.mark)}</span>
      <button class="pill pill--skip" type="button" data-intro-skip>${intro.skip} ${arrow()}</button>
    </div>
    <div class="intro__center">
      <p class="intro__eyebrow">${esc(intro.eyebrow)}</p>
      <h1 class="intro__title">${esc(intro.title)} <em>${esc(intro.titleAccent)}</em></h1>
      <div class="intro__status">
        <span class="intro__pulse"></span>
        <span>${esc(intro.statusLabel)}</span>
        <span class="intro__count" data-intro-count>0 / 2</span>
      </div>
    </div>
    <div class="intro__bottom">
      <button class="intro__sound" type="button" data-sound-toggle aria-label="${sound.on}">
        <span class="bars bars--mini" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        <span class="intro__sound-text"><strong>${sound.on}</strong><small>${sound.title} · ${sound.artist}</small></span>
      </button>
      <p class="intro__line">${esc(intro.footer)}</p>
      <div class="intro__ready">
        <span>${esc(intro.ready)}</span>
        <span class="intro__bars"><i data-intro-bar></i><i data-intro-bar></i></span>
      </div>
    </div>
    <span class="intro__enter">${esc(intro.enter)}</span>
  </div>
</div>`;

/* ── header ─────────────────────────────────────────────────── */

export const headerTemplate = () => `
<header class="site-header" id="site-header" data-header>
  <a class="brand" href="#top" aria-label="${esc(site.mark)} — home">
    <span class="brand__mark">${esc(site.mark)}</span>
    <span class="brand__tag">${site.tagline.map(esc).join("<br>")}</span>
  </a>
  <nav class="site-nav" aria-label="Primary">
    ${nav
      .map(
        (n) => `<a href="${n.href}">${esc(n.label)}${
          n.count ? `<sup>${n.count}</sup>` : ""
        }</a>`
      )
      .join("")}
  </nav>
  <div class="header__actions">
    <button class="icon-btn icon-btn--sound" type="button" data-sound-toggle aria-label="${sound.off}" aria-pressed="true">
      ${speaker()}
    </button>
    <button class="icon-btn" type="button" data-motion-toggle aria-label="Reduce motion" aria-pressed="false">
      ${pauseIcon(false)}
    </button>
    <a class="pill pill--talk magnetic" href="#letter">
      <span>Say hi</span>${arrow()}
    </a>
    <button class="menu-btn" type="button" data-menu-open aria-expanded="false" aria-controls="menu">
      <span class="menu-btn__label">${ui.menu}</span>
      <span class="menu-btn__icon" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
  <span class="scroll-progress" aria-hidden="true"><i data-scroll-progress></i></span>
</header>`;

/* ── hero + pinned story ───────────────────────────────────── */

export const storyTemplate = () => `
<section class="story" id="story">
  <div class="story__pin" data-story-pin>
    <div class="story__bgs" aria-hidden="true">
      <span class="story__bg story__bg--a"></span>
      <span class="story__bg story__bg--b"></span>
      <span class="story__bg story__bg--c"></span>
    </div>

    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="hero__inner">
        <div class="hero__copy">
          <p class="eyebrow hero__eyebrow"><span class="dot"></span>${esc(hero.eyebrow)}</p>
          <h1 class="hero__title display" id="hero-title">
            ${hero.title
              .map(
                (l) =>
                  `<span class="line"><span class="line__in">${
                    l.accent ? `<em>${esc(l.text)}</em>` : esc(l.text)
                  }</span></span>`
              )
              .join("")}
          </h1>
          <p class="hero__lead">${esc(hero.lead).replace("。", "。<br>")}</p>
          <div class="hero__cta">
            <a class="btn btn--light magnetic" href="${hero.primaryCta.href}">
              <span class="btn__label">${esc(hero.primaryCta.label)}</span>
              <span class="btn__icon">${arrow()}</span>
            </a>
            <a class="link-line" href="${hero.secondaryCta.href}">${esc(hero.secondaryCta.label)} ${arrow()}</a>
          </div>
        </div>

        <div class="hero__visual">
          <div class="portrait-stage" data-portrait-stage>
            <div class="portrait-parallax" data-portrait-parallax>
              <div class="portrait-orbits" aria-hidden="true">
                <span class="portrait-orbit portrait-orbit--1"></span>
                <span class="portrait-orbit portrait-orbit--2"></span>
                <span class="portrait-orbit portrait-orbit--3"></span>
              </div>
              <figure class="portrait">
                <img src="${hero.portrait.image}" alt="${esc(hero.portrait.alt)}" width="900" height="1200" data-portrait-img />
                <span class="portrait__veil"></span>
                <span class="portrait__glow" aria-hidden="true"></span>
                <button class="lights" type="button" data-theme-toggle aria-label="${esc(hero.portrait.lightsLabel)}" data-lights>
                  ${bulb()}
                  <span class="lights__tip">${esc(hero.portrait.lightsLabel)}</span>
                </button>
                <button class="magic magnetic" type="button" data-magic>
                  ${star("magic__star")}
                  <span>${esc(hero.portrait.magicLabel)}</span>
                  ${star("magic__star magic__star--right")}
                </button>
              </figure>
              <span class="portrait-star portrait-star--a" aria-hidden="true">${star()}</span>
              <span class="portrait-star portrait-star--b" aria-hidden="true">${star()}</span>
              <span class="portrait-star portrait-star--c" aria-hidden="true">${star()}</span>
              <div class="portrait__meta">
                <span class="portrait__vertical">${esc(hero.portrait.overline)}</span>
                <span class="portrait__caption">${esc(hero.portrait.caption)}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="hero__foot">
          <div class="hero__foot-left">
            <span>${esc(site.city)}</span>
            <span class="hero__facts">${site.heroFacts.map(esc).join(" <i>·</i> ")}</span>
          </div>
          <a class="hero__scroll" href="#manifesto">
            <span class="hero__scroll-line" aria-hidden="true"><i></i></span>
            ${esc(hero.scrollHint)}
          </a>
          <div class="hero__foot-right">
            <span>MADE WITH LOVE</span>
            <span>SINCE ${esc(site.since)}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="chapters">
      ${story.chapters
        .map(
          (ch, i) => `
        <article class="chapter" data-chapter="${i + 1}" aria-labelledby="chapter-${i + 1}-title">
          <div class="chapter__inner">
            <p class="eyebrow"><span class="dot"></span>${esc(ch.label)}</p>
            <h2 class="chapter__title display" id="chapter-${i + 1}-title">
              ${ch.title
                .map(
                  (line, idx) =>
                    `<span class="line"><span class="line__in">${
                      idx === ch.accentLine ? `<em>${esc(line)}</em>` : esc(line)
                    }</span></span>`
                )
                .join("")}
            </h2>
            <p class="chapter__body">${esc(ch.body)}</p>
            ${
              "cta" in ch && ch.cta
                ? `<a class="link-line chapter__cta" href="${ch.cta.href}">${esc(ch.cta.label)} ${arrow()}</a>`
                : `<p class="chapter__meta">${esc(ch.meta)}</p>`
            }
          </div>
        </article>`
        )
        .join("")}
    </div>

    <div class="story__progress" data-story-progress aria-hidden="true">
      ${hero.chapters
        .map(
          (c) => `
        <div class="story__progress-item" data-progress-item>
          <span class="story__progress-num">${c.id}</span>
          <span class="story__progress-line"><i></i></span>
          <span class="story__progress-label">${c.label}</span>
        </div>`
        )
        .join("")}
    </div>
  </div>
</section>`;

/* ── manifesto ─────────────────────────────────────────────── */

const manifestoLine = (line: { text: string; accent: boolean }) =>
  `<span class="manifesto__line ${line.accent ? "is-accent" : ""}">${line.text
    .split(" ")
    .map((w) => `<span class="word"><span class="word__in">${esc(w)}</span></span>`)
    .join(" ")}</span>`;

export const manifestoTemplate = () => `
<section class="manifesto" id="manifesto" data-manifesto>
  <div class="manifesto__bg" aria-hidden="true"><span class="manifesto__orb"></span></div>
  <div class="manifesto__head">
    <p class="eyebrow"><span class="dot"></span>${esc(manifesto.eyebrow)}</p>
    <span class="manifesto__orbit" aria-hidden="true">${star()}<i></i></span>
  </div>
  <h2 class="manifesto__title display">
    ${manifesto.lines.map(manifestoLine).join("")}
  </h2>
  <div class="manifesto__foot">
    <p class="manifesto__note">${esc(manifesto.note)}</p>
    <p class="manifesto__orbit-note"><span class="dot"></span>${esc(manifesto.orbitNote)}</p>
  </div>
</section>

<div class="ribbon" aria-hidden="true">
  <div class="ribbon__row">
    ${Array.from({ length: 2 }, () =>
      Array.from({ length: 3 }, () =>
        ribbon.map((r) => `<span>${esc(r)}</span><i>${star()}</i>`).join("")
      ).join("")
    ).join("")}
  </div>
</div>`;

/* ── moments ───────────────────────────────────────────────── */

export const momentsTemplate = () => `
<section class="moments" id="moments">
  <header class="moments__head">
    <div>
      <p class="eyebrow"><span class="dot"></span>${esc(moments.eyebrow)}</p>
      <h2 class="section-title display">
        <span class="line"><span class="line__in">${esc(moments.title[0])}</span></span>
        <span class="line"><span class="line__in"><em>${esc(moments.title[1])}</em></span></span>
      </h2>
    </div>
    <div class="moments__intro">
      <p>${esc(moments.intro)}</p>
      <div class="moments__count"><span data-moments-current>01</span><span class="moments__slash">/</span><span>${String(
        moments.items.length
      ).padStart(2, "0")}</span></div>
    </div>
  </header>

  <div class="moments__viewport" data-moments-viewport>
    <div class="moments__track" data-moments-track>
      ${moments.items
        .map(
          (m) => `
        <article class="moment-card" data-cursor="view" data-cursor-label="VIEW">
          <div class="moment-card__media">
            <img src="${m.image}" alt="${esc(m.alt)}" loading="lazy" decoding="async" />
            <span class="moment-card__shade" aria-hidden="true"></span>
            <span class="moment-card__num">${m.id}</span>
            <span class="moment-card__cat">${esc(m.category)}</span>
            <span class="moment-card__date">${esc(m.date)}</span>
          </div>
          <div class="moment-card__body">
            <div class="moment-card__row">
              <h3>${esc(m.title)}<span>${esc(m.titleCn)}</span></h3>
              ${star("moment-card__star")}
            </div>
            <p>${esc(m.caption)}</p>
          </div>
        </article>`
        )
        .join("")}
    </div>
    <div class="moments__hud">
      <span class="moments__hint">${esc(moments.hint)}</span>
      <span class="moments__bar"><i data-moments-progress></i></span>
      <span class="moments__label">${esc(moments.counterLabel)}</span>
    </div>
  </div>
</section>`;

/* ── milestones ────────────────────────────────────────────── */

export const milestonesTemplate = () => `
<section class="milestones" id="milestones">
  <header class="section-head">
    <div>
      <p class="eyebrow"><span class="dot"></span>${esc(milestones.eyebrow)}</p>
      <h2 class="section-title display">
        <span class="line"><span class="line__in">${esc(milestones.title[0])}</span></span>
        <span class="line"><span class="line__in"><em>${esc(milestones.title[1])}</em></span></span>
      </h2>
    </div>
    <div class="section-head__aside">
      <p>${esc(milestones.intro)}</p>
      <span class="section-head__count">${esc(milestones.count)}</span>
    </div>
  </header>

  <div class="timeline">
    ${milestones.items
      .map(
        (m, i) => `
      <div class="timeline__row" data-timeline-row data-image="${m.image}" data-reveal style="--i:${i}">
        <span class="timeline__date">${esc(m.date)}</span>
        <span class="timeline__dot" aria-hidden="true"></span>
        <div class="timeline__main">
          <h3>${esc(m.title)} <span>${esc(m.titleCn)}</span></h3>
          <p>${esc(m.note)}</p>
        </div>
        <span class="timeline__index">${String(i + 1).padStart(2, "0")}</span>
        ${star("timeline__star")}
      </div>`
      )
      .join("")}
  </div>
  <div class="timeline__preview" data-timeline-preview aria-hidden="true">
    <img src="" alt="" />
  </div>
</section>`;

/* ── about ─────────────────────────────────────────────────── */

export const aboutTemplate = () => `
<section class="about" id="about">
  <div class="about__media" data-reveal>
    <div class="about__frame">
      <img src="${about.portrait.image}" alt="${esc(about.portrait.alt)}" loading="lazy" decoding="async" data-about-img />
      <span class="about__frame-shade" aria-hidden="true"></span>
      <span class="about__frame-star" aria-hidden="true">${star()}</span>
    </div>
    <span class="about__vertical">${esc(about.portrait.vertical)}</span>
    <p class="about__caption">${esc(about.portrait.caption)}</p>
  </div>

  <div class="about__copy">
    <p class="eyebrow"><span class="dot"></span>${esc(about.eyebrow)}</p>
    <h2 class="about__title display">
      <span class="line"><span class="line__in">${esc(about.title[0])}</span></span>
      <span class="line"><span class="line__in"><em>${esc(about.title[1])}</em></span></span>
    </h2>
    <div class="about__text">
      ${about.paragraphs.map((p) => `<p data-reveal>${esc(p)}</p>`).join("")}
    </div>
    <p class="about__signature">${esc(about.signature)}</p>
    <div class="about__stats" data-reveal>
      ${about.stats
        .map(
          (s) => `<div class="about__stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`
        )
        .join("")}
    </div>
    <div class="about__tags" data-reveal>
      ${about.tags.map((t) => `<span>${esc(t)}</span>`).join("")}
    </div>
    <blockquote class="about__quote" data-reveal>${esc(about.quote)}</blockquote>
  </div>
</section>`;

/* ── reasons ───────────────────────────────────────────────── */

export const reasonsTemplate = () => `
<section class="reasons" id="reasons">
  <header class="section-head">
    <div>
      <p class="eyebrow"><span class="dot"></span>${esc(reasons.eyebrow)}</p>
      <h2 class="section-title display">
        <span class="line"><span class="line__in">${esc(reasons.title[0])}</span></span>
        <span class="line"><span class="line__in"><em>${esc(reasons.title[1])}</em></span></span>
      </h2>
    </div>
    <div class="section-head__aside"><p>${esc(reasons.intro)}</p></div>
  </header>

  <div class="reasons__grid">
    ${reasons.items
      .map(
        (r, i) => `
      <article class="reason-card tilt" data-reveal style="--i:${i}">
        <div class="reason-card__top">
          <span class="reason-card__num">${esc(r.number)}</span>
          ${star("reason-card__star")}
        </div>
        <div class="reason-card__body">
          <h3>${esc(r.title)}</h3>
          <p class="reason-card__cn">${esc(r.titleCn)}</p>
          <p class="reason-card__text">${esc(r.body)}</p>
        </div>
        <span class="reason-card__glow" aria-hidden="true"></span>
      </article>`
      )
      .join("")}
  </div>
</section>`;

/* ── notes / faq ───────────────────────────────────────────── */

export const notesTemplate = () => `
<section class="notes" id="notes">
  <div class="notes__head">
    <p class="eyebrow"><span class="dot"></span>${esc(notes.eyebrow)}</p>
    <h2 class="section-title display">
      <span class="line"><span class="line__in">${esc(notes.title[0])}</span></span>
      <span class="line"><span class="line__in"><em>${esc(notes.title[1])}</em></span></span>
    </h2>
    <p class="notes__intro">${esc(notes.intro)}</p>
    <span class="notes__doodle" aria-hidden="true">${starLine(3)}</span>
  </div>
  <div class="acc" data-accordion>
    ${notes.items
      .map(
        (n, i) => `
        <div class="acc__item ${i === 0 ? "is-open" : ""}" data-acc-item>
          <button class="acc__trigger" type="button" aria-expanded="${i === 0}" aria-controls="acc-panel-${i}" id="acc-trigger-${i}">
            <span class="acc__num">${String(i + 1).padStart(2, "0")}</span>
            <span class="acc__q"><span>${esc(n.question)}</span><small>${esc(n.questionCn)}</small></span>
            <span class="acc__icon">${plus()}</span>
          </button>
          <div class="acc__panel" id="acc-panel-${i}" role="region" aria-labelledby="acc-trigger-${i}" ${i !== 0 ? "inert" : ""}>
            <div class="acc__panel-inner"><p>${esc(n.answer)}</p></div>
          </div>
        </div>`
      )
      .join("")}
  </div>
  <p class="notes__footer">${esc(notes.footer)} ${star("mini-star")}</p>
</section>`;

/* ── letter ────────────────────────────────────────────────── */

export const letterTemplate = () => `
<section class="letter-cta" id="letter">
  ${scrollStarTemplate("letter", "lav")}
  <div class="letter-cta__aurora" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="letter-cta__orbits" aria-hidden="true">
    <span></span><span></span><span></span>
  </div>
  <div class="letter-cta__inner">
    <p class="eyebrow"><span class="dot"></span>${esc(letter.eyebrow)}</p>
    <h2 class="letter-cta__title display">
      <span class="line"><span class="line__in">${esc(letter.title[0])}</span></span>
      <span class="line"><span class="line__in"><em>${esc(letter.title[1])}</em></span></span>
    </h2>
    <p class="letter-cta__lead">${esc(letter.lead)}</p>
    <button class="btn btn--light btn--lg magnetic" type="button" data-letter-open>
      <span class="btn__label">${esc(letter.cta)}</span>
      <span class="btn__icon">${arrow()}</span>
    </button>
    <p class="letter-cta__meta">${esc(letter.meta)}</p>
  </div>
  <div class="letter-cta__seal" aria-hidden="true">
    <svg viewBox="0 0 160 160" class="seal">
      <defs>
        <path id="sealCircle" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
      </defs>
      <circle cx="80" cy="80" r="72" class="seal__ring"></circle>
      <text class="seal__text"><textPath href="#sealCircle" startOffset="0">SEALED WITH A LITTLE MAGIC · OPEN WHEN YOU MISS ME · </textPath></text>
      <text x="80" y="92" text-anchor="middle" class="seal__mark">${esc(letter.seal)}</text>
      <circle cx="80" cy="80" r="40" class="seal__inner"></circle>
    </svg>
  </div>
</section>`;

/* ── footer ────────────────────────────────────────────────── */

export const footerTemplate = () => `
<footer class="footer" id="footer">
  <div class="footer__top">
    <div class="footer__cta">
      <p class="eyebrow"><span class="dot"></span>${esc(footer.eyebrow)}</p>
      <h2 class="footer__title display">${esc(footer.title)}</h2>
      <p class="footer__title-cn">${esc(footer.titleCn)}</p>
      <button class="btn btn--ghost magnetic" type="button" data-letter-open>
        <span class="btn__label">${esc(footer.cta.label)}</span>
        <span class="btn__icon">${arrow()}</span>
      </button>
    </div>
    <div class="footer__cols">
      ${footer.columns
        .map(
          (c) => `
        <div class="footer__col">
          <h3>${esc(c.title)}</h3>
          ${c.links
            .map(
              (l) =>
                `<a href="${l.href}" ${"action" in l ? `data-${l.action}-open` : ""}>${esc(l.label)} ${arrow(
                  "footer__arrow"
                )}</a>`
            )
            .join("")}
        </div>`
        )
        .join("")}
      <div class="footer__col footer__col--say">
        <h3>${esc(footer.emailLabel)}</h3>
        <button type="button" class="footer__copy" data-copy="${esc(footer.email)}">${esc(
  footer.email
)} ${arrow("footer__arrow")}</button>
        <button type="button" class="footer__secret" data-secret>${esc(
          footer.secretLabel
        )} <span class="footer__secret-star">${star()}</span></button>
      </div>
    </div>
  </div>

  <div class="footer__giant" aria-hidden="true">${esc(footer.bigWord)}</div>

  <div class="footer__bottom">
    <span>${esc(footer.copyright)}</span>
    <span class="footer__made">${esc(footer.madeWith)}</span>
    <a class="footer__top-link" href="#top" data-scroll-top>${esc(footer.backToTop)} ${arrow()}</a>
  </div>
</footer>`;

/* ── fixed UI ──────────────────────────────────────────────── */

export const soundDockTemplate = () => `
<div class="sound-dock" data-sound-dock>
  <button class="sound-dock__main" type="button" data-sound-toggle aria-pressed="true" aria-label="${sound.off}">
    <span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
    <span class="sound-dock__text">
      <strong data-sound-label>${sound.on}</strong>
      <small>${sound.title} · ${sound.artist}</small>
    </span>
  </button>
  <button class="sound-dock__plus" type="button" data-sound-panel aria-label="${sound.panelTitle}" aria-expanded="false">
    <span aria-hidden="true">+</span>
  </button>
  <div class="sound-panel" data-sound-panel-box aria-hidden="true">
    <div class="sound-panel__head">
      <span>${sound.panelTitle}</span>
      <button type="button" data-sound-panel aria-label="${sound.close}">×</button>
    </div>
    <label class="slider">
      <span>${sound.music}</span>
      <input type="range" min="0" max="100" value="55" data-music-volume />
      <output data-music-output>55</output>
    </label>
    <label class="slider">
      <span>${sound.effects}</span>
      <input type="range" min="0" max="100" value="60" data-effects-volume />
      <output data-effects-output>60</output>
    </label>
    <button class="switch" type="button" data-motion-toggle aria-pressed="false">
      <span>${sound.motion}</span><i aria-hidden="true"><b></b></i>
    </button>
    <p class="sound-panel__note">${sound.panelNote}</p>
  </div>
</div>

<button class="replay" type="button" data-replay aria-label="${ui.replay}">
  <span class="replay__text">${ui.replay}</span> ${star("replay__star")}
</button>

<div class="cursor" data-cursor aria-hidden="true">
  <span class="cursor__ring"></span>
  <span class="cursor__dot"></span>
  <span class="cursor__label"></span>
</div>

<div class="toast" role="status" aria-live="polite" data-toast></div>`;

export const menuTemplate = () => `
<div class="menu" id="menu" aria-hidden="true" data-menu>
  <div class="menu__bg" aria-hidden="true"></div>
  <div class="menu__top">
    <span class="brand__mark">${esc(site.mark)}</span>
    <button class="menu__close" type="button" data-menu-close aria-label="${ui.close}">
      <span>${ui.close}</span><i aria-hidden="true"></i>
    </button>
  </div>
  <nav class="menu__nav" aria-label="Mobile">
    ${nav
      .map(
        (n, i) => `<a href="${n.href}"><span class="menu__num">${String(i + 1).padStart(
          2,
          "0"
        )}</span><span>${esc(n.label)}</span>${arrow()}</a>`
      )
      .join("")}
  </nav>
  <div class="menu__bottom">
    <button type="button" class="menu__action" data-sound-toggle>
      <span class="bars bars--mini" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <span data-menu-sound>${sound.on}</span>
    </button>
    <button type="button" class="menu__action" data-theme-toggle>
      <span>${ui.theme}</span><span class="menu__theme-state" data-menu-theme>Night</span>
    </button>
    <span class="menu__loc">${esc(site.city)}</span>
  </div>
  <p class="menu__tag">${site.tagline.map(esc).join(" ")}</p>
</div>`;

export const letterModalTemplate = () => `
<div class="modal" id="letter-modal" data-modal aria-hidden="true">
  <div class="modal__backdrop" data-modal-close></div>
  <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="letter-title" aria-describedby="letter-body">
    <button class="modal__close" type="button" data-modal-close aria-label="${esc(letter.close)}">
      <span>${ui.close}</span><i aria-hidden="true"></i>
    </button>
    <div class="letter-paper">
      <div class="letter-paper__seal" aria-hidden="true">${esc(letter.seal)}</div>
      <header class="letter-paper__head">
        <p class="letter-paper__date">${esc(letter.modalDate)}</p>
        <h2 id="letter-title">${esc(letter.modalTitle)}</h2>
      </header>
      <div class="letter-paper__body" id="letter-body" data-letter-body>
        ${letter.paragraphs
          .map((p, i) => {
            if (i === 0) return `<p class="letter-paper__greeting">${esc(p)}</p>`;
            return `<p>${esc(p)}</p>`;
          })
          .join("")}
        <p class="letter-paper__signature">${esc(letter.signature)}</p>
        <p class="letter-paper__ps">${esc(letter.ps)}</p>
      </div>
    </div>
  </div>
</div>`;

export const skipLink = () => `<a class="skip-link" href="#story">Skip to content</a>`;

export const appTemplate = () => `
${headerTemplate()}
<main id="main">
  ${storyTemplate()}
  ${manifestoTemplate()}
  ${magicWandTemplate()}
  ${momentsTemplate()}
  ${milestonesTemplate()}
  ${aboutTemplate()}
  ${reasonsTemplate()}
  ${notesTemplate()}
  ${letterTemplate()}
</main>
${footerTemplate()}
${soundDockTemplate()}
${menuTemplate()}
${letterModalTemplate()}
`;
