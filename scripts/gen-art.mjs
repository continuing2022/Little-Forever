/* Generates the site's placeholder artwork as self-contained SVGs.
   Run: node scripts/gen-art.mjs */
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p) => resolve(root, p);
mkdirSync(out("public/images/moments"), { recursive: true });

const rnd = (seed) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
const r2 = (n) => Math.round(n * 10) / 10;

const grain = (op = 0.07) => `
<filter id="grain" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.86" numOctaves="3" stitchTiles="stitch"/>
  <feColorMatrix type="saturate" values="0"/>
</filter>
<rect width="100%" height="100%" filter="url(#grain)" opacity="${op}" style="mix-blend-mode:overlay"/>`;

const star4 = (x, y, r, fill, op = 1, rot = 0) =>
  `<path d="M0 -1C.09 -.32 .32 -.09 1 0 .32 .09 .09 .32 0 1-.09 .32-.32 .09-1 0-.32-.09-.09-.32 0-1Z" transform="translate(${r2(x)} ${r2(y)}) rotate(${rot}) scale(${r2(r)})" fill="${fill}" opacity="${op}"/>`;

const dot = (x, y, r, fill, op = 1) =>
  `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${fill}" opacity="${op}"/>`;

function scatter(n, seed, w, h, opts = {}) {
  const { min = 0.6, max = 1.9, colors = ["#f3ecff", "#cfc2ff", "#f6e3ee"], op = [0.25, 0.85], yMax = h } = opts;
  const rand = rnd(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = rand() * w;
    const y = rand() * yMax;
    const r = min + rand() * (max - min);
    const c = colors[Math.floor(rand() * colors.length)];
    s += dot(x, y, r, c, op[0] + rand() * (op[1] - op[0]));
  }
  return s;
}

function sparkles(n, seed, w, h, opts = {}) {
  const { size = [3, 9], colors = ["#efe6ff", "#c9b8ff", "#f7dfe9"], op = [0.5, 0.95] } = opts;
  const rand = rnd(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = 30 + rand() * (w - 60);
    const y = 30 + rand() * (h - 60);
    s += star4(x, y, size[0] + rand() * (size[1] - size[0]), colors[Math.floor(rand() * colors.length)], op[0] + rand() * (op[1] - op[0]), rand() * 90);
  }
  return s;
}

function svg(w, h, body, extra = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">
<defs>
${extra}
${grain()}
</defs>
${body}
</svg>
`;
}

/* ─────────────────────────── portrait ─────────────────────────── */

{
  const w = 900, h = 1200;
  const bust = "M348 334C344 350 342 362 339 384 338 398 330 412 320 428 306 442 310 452 313 460 322 458 326 464 330 470 324 476 328 482 332 488 326 492 330 498 334 506 338 514 346 520 362 534 386 548 400 566 410 580 412 598 408 614 402 636 390 652 372 664 340 684 318 726 310 790 300 880 304 1000 310 1100 310 1200L310 1200H650C642 1080 634 980 624 890 614 800 600 740 574 700 552 666 526 648 506 634 520 612 526 588 526 566 520 540 512 520 512 500 534 470 528 430 530 390 533 354 533 315 520 288 502 252 460 236 420 250 380 264 352 300 348 334Z";
  const profile = "M420 250C380 264 352 300 348 334 344 350 342 362 339 384 338 398 330 412 320 428 306 442 310 452 313 460 322 458 326 464 330 470 324 476 328 482 332 488 326 492 330 498 334 506 338 514 346 520 362 534 386 548 400 566 410 580 412 598 408 614";
  const defs = `
<radialGradient id="bg" cx="52%" cy="40%" r="78%">
  <stop offset="0" stop-color="#352754"/><stop offset=".5" stop-color="#1d1530"/><stop offset="1" stop-color="#0d0916"/>
</radialGradient>
<radialGradient id="moon" cx="36%" cy="30%" r="76%">
  <stop offset="0" stop-color="#fdf7f1"/><stop offset=".42" stop-color="#ecdef3"/><stop offset=".78" stop-color="#c4afde"/><stop offset="1" stop-color="#9a82c2"/>
</radialGradient>
<linearGradient id="figure" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#241933"/><stop offset=".45" stop-color="#150e22"/><stop offset="1" stop-color="#0a0711"/>
</linearGradient>
<linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#d8c9ff" stop-opacity=".6"/><stop offset=".5" stop-color="#f0c4dc" stop-opacity=".3"/><stop offset="1" stop-color="#9fe3cd" stop-opacity=".42"/>
</linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#e3d8ff"/><stop offset=".42" stop-color="#f7dcea"/><stop offset=".72" stop-color="#c7f5e1"/><stop offset="1" stop-color="#a68fe8"/>
</linearGradient>
<linearGradient id="rimFade" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#f0e6ff" stop-opacity=".95"/><stop offset=".55" stop-color="#e6cfe6" stop-opacity=".7"/><stop offset="1" stop-color="#b7a2e8" stop-opacity="0"/>
</linearGradient>
<linearGradient id="auroraA" x1="0" y1="0" x2="1" y2=".2">
  <stop offset="0" stop-color="#9c86ff" stop-opacity="0"/><stop offset=".35" stop-color="#b8a2ff" stop-opacity=".55"/><stop offset=".7" stop-color="#e6b7dd" stop-opacity=".4"/><stop offset="1" stop-color="#a9f0d8" stop-opacity="0"/>
</linearGradient>
<linearGradient id="auroraB" x1="1" y1="0" x2="0" y2=".4">
  <stop offset="0" stop-color="#9df0d8" stop-opacity="0"/><stop offset=".45" stop-color="#8fe6d0" stop-opacity=".32"/><stop offset="1" stop-color="#b9a4ff" stop-opacity="0"/>
</linearGradient>
<radialGradient id="skinglow" cx="50%" cy="50%" r="50%">
  <stop offset="0" stop-color="#d9c9ff" stop-opacity=".22"/><stop offset="1" stop-color="#d9c9ff" stop-opacity="0"/>
</radialGradient>
<filter id="blur70" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="70"/></filter>
<filter id="blur34" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter>
<filter id="blur12" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="blur4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
<radialGradient id="vig" cx="50%" cy="45%" r="72%">
  <stop offset=".45" stop-color="#07050c" stop-opacity="0"/><stop offset="1" stop-color="#07050c" stop-opacity=".62"/>
</radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#0d0916" stop-opacity="0"/><stop offset=".55" stop-color="#0d0916" stop-opacity=".6"/><stop offset="1" stop-color="#0d0916" stop-opacity=".98"/>
</linearGradient>
<mask id="cres"><rect width="900" height="1200" fill="#fff"/><circle cx="752" cy="196" r="66" fill="#000"/></mask>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#bg)"/>`;
  body += `<ellipse cx="610" cy="380" rx="300" ry="260" fill="#8d74d6" opacity=".22" filter="url(#blur70)"/>`;
  body += `<ellipse cx="300" cy="720" rx="240" ry="300" fill="#5f8bcf" opacity=".14" filter="url(#blur70)"/>`;
  body += `<circle cx="470" cy="520" r="400" fill="#b9a3ea" opacity=".18" filter="url(#blur70)"/>`;
  body += scatter(48, 11, w, h, { min: 0.5, max: 1.6, op: [0.2, 0.75], yMax: 1120 });

  body += `<circle cx="478" cy="522" r="338" fill="url(#moon)" opacity=".96"/>`;
  body += `<circle cx="478" cy="522" r="338" fill="none" stroke="#f6ecff" stroke-opacity=".28"/>`;
  body += `<circle cx="478" cy="522" r="352" fill="none" stroke="#d9c8ff" stroke-opacity=".12" stroke-width="2"/>`;
  body += `<ellipse cx="380" cy="420" rx="58" ry="44" fill="#8d76b8" opacity=".08" filter="url(#blur12)"/>`;
  body += `<ellipse cx="600" cy="620" rx="72" ry="50" fill="#7e68a8" opacity=".07" filter="url(#blur12)"/>`;
  body += `<ellipse cx="520" cy="330" rx="40" ry="30" fill="#8d76b8" opacity=".06" filter="url(#blur12)"/>`;

  body += `<path d="M-120 720C160 520 350 920 1020 520" stroke="url(#auroraA)" stroke-width="150" opacity=".65" filter="url(#blur34)" style="mix-blend-mode:screen"/>`;
  body += `<path d="M-80 980C300 900 520 1140 980 880" stroke="url(#auroraB)" stroke-width="120" opacity=".55" filter="url(#blur34)" style="mix-blend-mode:screen"/>`;
  body += `<ellipse cx="450" cy="470" rx="240" ry="270" fill="#cbb8ff" opacity=".28" filter="url(#blur70)"/>`;

  // bun behind the head
  body += `<circle cx="548" cy="370" r="80" fill="url(#figure)"/>`;
  body += `<circle cx="548" cy="370" r="80" fill="none" stroke="url(#rim)" stroke-width="2" opacity=".45" filter="url(#blur4)"/>`;
  body += `<path d="M500 336c38-24 80-16 104 16M488 366c38-8 72 6 90 30M502 404c32 2 60 18 72 38" stroke="url(#hair)" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>`;
  body += `<circle cx="548" cy="370" r="96" fill="none" stroke="#d9ccff" stroke-opacity=".1"/>`;

  // bust
  body += `<path d="${bust}" fill="url(#figure)"/>`;
  body += `<ellipse cx="378" cy="420" rx="110" ry="150" fill="url(#skinglow)" filter="url(#blur34)"/>`;

  // facial details
  body += `<path d="M348 398C360 391 374 391 386 397" stroke="#cbb8ff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>`;
  body += `<path d="M350 432C360 425 374 426 384 433" stroke="#e8dcff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`;
  body += `<path d="M358 429l-3 8M369 427l-2 8M379 431l-1 7" stroke="#e8dcff" stroke-opacity=".35" stroke-width="1.3" stroke-linecap="round"/>`;
  body += `<ellipse cx="366" cy="482" rx="30" ry="18" fill="#f1a9c4" opacity=".1" filter="url(#blur12)"/>`;
  body += `<path d="M318 472C324 469 331 471 336 476 331 480 324 480 319 478Z" fill="#e9a7bd" opacity=".32"/>`;
  body += dot(322, 459, 1.6, "#e8dcff", 0.5);
  // necklace
  body += `<path d="M394 630C424 656 466 662 498 644" stroke="#e8dcff" stroke-opacity=".28" stroke-width="1.4" fill="none"/>`;
  body += star4(452, 660, 4, "#e8dcff", 0.75);
  // dress neckline
  body += `<path d="M372 664C396 700 438 726 482 728 526 730 558 714 574 700" stroke="#d9ccff" stroke-opacity=".12" stroke-width="2" fill="none"/>`;
  body += `<path d="M330 820C370 790 420 774 462 772 506 770 550 782 588 806" stroke="#d9ccff" stroke-opacity=".07" stroke-width="1.6" fill="none"/>`;
  // loose strands
  body += `<path d="M620 424C640 500 628 580 604 648 586 700 584 748 592 800" stroke="url(#hair)" stroke-opacity=".4" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  body += `<path d="M596 438C614 520 600 596 578 660" stroke="url(#hair)" stroke-opacity=".26" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  body += `<path d="M452 252C500 246 548 270 574 312" stroke="#f0e6ff" stroke-opacity=".12" stroke-width="16" stroke-linecap="round" filter="url(#blur4)"/>`;

  // rim light:
  body += `<path d="${profile}" fill="none" stroke="url(#rimFade)" stroke-width="13" opacity=".25" filter="url(#blur4)"/>`;
  body += `<path d="${profile}" fill="none" stroke="url(#rimFade)" stroke-width="2.6" opacity=".9" filter="url(#blur4)"/>`;
  body += `<path d="M408 614C402 636 390 652 372 664 340 684 318 726 310 790" fill="none" stroke="url(#rimFade)" stroke-width="7" opacity=".18" filter="url(#blur4)"/>`;
  body += `<path d="M408 614C402 636 390 652 372 664 340 684 318 726 310 790" fill="none" stroke="url(#rimFade)" stroke-width="1.8" opacity=".45"/>`;

  body += `<path d="M-60 1060C260 920 560 1220 980 980" stroke="url(#auroraA)" stroke-width="90" opacity=".3" filter="url(#blur34)" style="mix-blend-mode:screen"/>`;
  body += `<circle cx="716" cy="204" r="66" fill="#f7ecff" opacity=".8" mask="url(#cres)"/>`;

  body += scatter(32, 23, w, h, { min: 0.6, max: 2.2, op: [0.3, 0.95], yMax: 1120 });
  body += sparkles(12, 31, w, h, { size: [3, 9], op: [0.5, 0.95] });
  body += star4(760, 640, 7, "#e9dcff", 0.9);
  body += star4(170, 440, 5, "#c9f3e2", 0.75);
  body += `<rect y="900" width="${w}" height="300" fill="url(#fade)"/>`;
  body += `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;
  writeFileSync(out("public/images/portrait.svg"), svg(w, h, body, defs));
}

/* ───────────────────────── constellation ──────────────────────── */

{
  const w = 1000, h = 1250;
  const defs = `
<radialGradient id="sky" cx="52%" cy="36%" r="80%">
  <stop offset="0" stop-color="#2b2150"/><stop offset=".5" stop-color="#171128"/><stop offset="1" stop-color="#0b0813"/>
</radialGradient>
<radialGradient id="neb" cx="50%" cy="50%" r="50%">
  <stop offset="0" stop-color="#9b82ea" stop-opacity=".5"/><stop offset="1" stop-color="#9b82ea" stop-opacity="0"/>
</radialGradient>
<radialGradient id="neb2" cx="50%" cy="50%" r="50%">
  <stop offset="0" stop-color="#eaa6c6" stop-opacity=".38"/><stop offset="1" stop-color="#eaa6c6" stop-opacity="0"/>
</radialGradient>
<linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a3c"/><stop offset="1" stop-color="#0c0814"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c7b6ff"/><stop offset="1" stop-color="#9de8d2"/></linearGradient>
<filter id="b60" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="60"/></filter>
<filter id="b20" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20"/></filter>
<filter id="b6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
<mask id="cres2"><rect width="1000" height="1250" fill="#fff"/><circle cx="188" cy="132" r="74" fill="#000"/></mask>`;

  const pts = [
    [500, 792], [382, 604], [306, 486], [318, 372], [402, 326], [500, 400], [598, 326], [682, 372], [694, 486], [618, 604],
  ];
  const chain = [...pts, pts[0]];
  let lines = "";
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    lines += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#c7b6ff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="3 5"/>`;
  }
  // internal chords
  lines += `<path d="M382 604L500 792M618 604L500 792M500 400L500 792M306 486L500 400M694 486L500 400" stroke="#c7b6ff" stroke-opacity=".2" stroke-width="1.1" stroke-dasharray="2 8"/>`;

  let body = `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  body += `<ellipse cx="560" cy="430" rx="340" ry="280" fill="url(#neb)" filter="url(#b60)"/>`;
  body += `<ellipse cx="330" cy="700" rx="280" ry="320" fill="url(#neb2)" filter="url(#b60)"/>`;
  body += scatter(120, 5, w, h, { min: 0.4, max: 1.4, op: [0.15, 0.7], yMax: 1150 });

  // chart rings
  body += `<circle cx="500" cy="560" r="356" fill="none" stroke="#c9b8ff" stroke-opacity=".1" stroke-width="1"/>`;
  body += `<circle cx="500" cy="560" r="300" fill="none" stroke="#c9b8ff" stroke-opacity=".06" stroke-width="1" stroke-dasharray="1 9"/>`;
  body += `<circle cx="500" cy="560" r="420" fill="none" stroke="#c9b8ff" stroke-opacity=".05" stroke-width="1" stroke-dasharray="40 14"/>`;
  // tick marks
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const x1 = 500 + Math.cos(a) * 440, y1 = 560 + Math.sin(a) * 440;
    const x2 = 500 + Math.cos(a) * (i % 4 === 0 ? 452 : 446), y2 = 560 + Math.sin(a) * (i % 4 === 0 ? 452 : 446);
    body += `<path d="M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}" stroke="#d9ccff" stroke-opacity="${i % 4 === 0 ? 0.24 : 0.12}"/>`;
  }

  // heart glow
  body += `<ellipse cx="500" cy="560" rx="300" ry="320" fill="url(#neb)" opacity=".55" filter="url(#b60)"/>`;
  body += `<ellipse cx="500" cy="600" rx="160" ry="200" fill="url(#neb2)" opacity=".35" filter="url(#b60)"/>`;
  body += lines;
  pts.forEach((p, i) => {
    const big = [0, 4, 6, 9].includes(i);
    body += `<circle cx="${p[0]}" cy="${p[1]}" r="${big ? 16 : 9}" fill="#cfbfff" opacity=".22" filter="url(#b6)"/>`;
    body += star4(p[0], p[1], big ? 9 : 5.5, "#f4ecff", 0.95);
    body += dot(p[0], p[1], 2.2, "#fff");
    if (i % 2 === 0) body += `<circle cx="${p[0]}" cy="${p[1]}" r="${big ? 26 : 16}" fill="none" stroke="#d9ccff" stroke-opacity=".3"/>`;
  });
  body += star4(500, 792, 12, "#f8e9ff", 1);
  body += `<circle cx="500" cy="792" r="9" fill="#fff" filter="url(#b6)"/>`;

  // small constellation label strokes
  body += `<path d="M756 660h54M756 672h30" stroke="#d9ccff" stroke-opacity=".28"/>`;
  body += `<path d="M176 802h40M176 814h22" stroke="#d9ccff" stroke-opacity=".18"/>`;

  // moon
  body += `<circle cx="150" cy="108" r="68" fill="#f6ecff" opacity=".75" mask="url(#cres2)"/>`;

  // horizon
  body += `<ellipse cx="500" cy="1090" rx="520" ry="140" fill="#8c6fd6" opacity=".2" filter="url(#b60)"/>`;
  body += `<path d="M0 1120C180 1084 340 1076 520 1094 700 1112 860 1088 1000 1064V1250H0Z" fill="url(#hill)" opacity=".92"/>`;
  body += `<path d="M0 1120C180 1084 340 1076 520 1094 700 1112 860 1088 1000 1064" fill="none" stroke="#c7b6ff" stroke-opacity=".22" stroke-width="1.5"/>`;

  // shooting star
  body += `<path d="M712 242L824 170" stroke="#f6ecff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>`;
  body += `<path d="M712 242L766 206" stroke="#f6ecff" stroke-opacity=".18" stroke-width="7" stroke-linecap="round" filter="url(#b6)"/>`;
  body += star4(712, 242, 5, "#fbf3ff", 0.95);

  // compass
  body += `<circle cx="126" cy="1054" r="38" fill="none" stroke="#d9ccff" stroke-opacity=".18"/>`;
  body += `<circle cx="126" cy="1054" r="30" fill="none" stroke="#d9ccff" stroke-opacity=".1"/>`;
  body += `<path d="M126 1022v64M94 1054h64" stroke="#d9ccff" stroke-opacity=".15"/>`;
  body += star4(126, 1054, 5, "#e8dcff", 0.5);

  body += scatter(28, 9, w, h, { min: 0.5, max: 1.6, op: [0.2, 0.8], yMax: 960 });
  body += sparkles(8, 3, w, h, { size: [2, 6] });
  body += `<rect width="${w}" height="${h}" fill="url(#neb)" opacity="0"/>`;
  writeFileSync(out("public/images/constellation.svg"), svg(w, h, body, defs));
}

/* ───────────────────────── moments ───────────────────────────── */

const momentDefs = `
<filter id="b80" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="80"/></filter>
<filter id="b30" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30"/></filter>
<filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="b4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>`;

/* 01 — first hello */
{
  const w = 1000, h = 1250;
  const defs = momentDefs + `
<linearGradient id="sky" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#1a1230"/><stop offset=".55" stop-color="#241a41"/><stop offset="1" stop-color="#33214e"/></linearGradient>
<radialGradient id="orbA" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#d8c9ff"/><stop offset="1" stop-color="#a88cf0" stop-opacity="0"/></radialGradient>
<radialGradient id="orbB" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#c8f4e4"/><stop offset="1" stop-color="#7cd8bf" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="48%" r="72%"><stop offset=".5" stop-color="#07050c" stop-opacity="0"/><stop offset="1" stop-color="#07050c" stop-opacity=".55"/></radialGradient>
<mask id="c1"><rect width="1000" height="1250" fill="#fff"/><circle cx="286" cy="242" r="66" fill="#000"/></mask>`;
  let body = `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  body += `<ellipse cx="700" cy="380" rx="330" ry="280" fill="#7f68d8" opacity=".3" filter="url(#b80)"/>`;
  body += `<ellipse cx="260" cy="760" rx="280" ry="300" fill="#d68fb8" opacity=".18" filter="url(#b80)"/>`;
  body += scatter(70, 4, w, h, { min: 0.4, max: 1.8, op: [0.2, 0.9], yMax: 1180 });
  body += sparkles(12, 8, w, h, { size: [3, 9] });
  body += `<circle cx="220" cy="176" r="66" fill="#f8efff" opacity=".82" mask="url(#c1)"/>`;
  body += `<circle cx="500" cy="640" r="300" fill="none" stroke="#cbb8ff" stroke-opacity=".1" stroke-dasharray="1 12"/>`;
  body += `<circle cx="500" cy="640" r="240" fill="none" stroke="#cbb8ff" stroke-opacity=".07"/>`;
  body += `<path d="M342 768C420 690 560 792 654 726" stroke="#d9ccff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 13"/>`;
  body += `<circle cx="342" cy="768" r="86" fill="url(#orbA)" opacity=".55" filter="url(#b30)"/>`;
  body += `<circle cx="654" cy="726" r="86" fill="url(#orbB)" opacity=".55" filter="url(#b30)"/>`;
  body += `<circle cx="342" cy="768" r="26" fill="none" stroke="#d8c9ff" stroke-opacity=".4"/>`;
  body += `<circle cx="654" cy="726" r="26" fill="none" stroke="#c8f4e4" stroke-opacity=".4"/>`;
  body += `<circle cx="342" cy="768" r="8" fill="#f6efff"/><circle cx="654" cy="726" r="8" fill="#eafff8"/>`;
  body += star4(342, 768, 15, "#f2e9ff", 0.95) + star4(654, 726, 13, "#dffff4", 0.95);
  body += `<path d="M760 260L844 204" stroke="#f6ecff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>`;
  body += `<path d="M760 260L806 228" stroke="#f6ecff" stroke-opacity=".14" stroke-width="6" stroke-linecap="round" filter="url(#b4)"/>`;
  body += star4(760, 260, 4.5, "#fbf3ff", 0.9);
  body += `<path d="M250 912C400 1012 610 1006 762 902" stroke="#cbb8ff" stroke-opacity=".1" stroke-width="1.5"/>`;
  body += `<ellipse cx="500" cy="1220" rx="520" ry="150" fill="#8f77d8" opacity=".22" filter="url(#b80)"/>`;
  body += `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;
  writeFileSync(out("public/images/moments/01-first-hello.svg"), svg(w, h, body, defs));
}

/* 02 — first trip */
{
  const w = 1000, h = 1250;
  const defs = momentDefs + `
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#221a3c"/><stop offset=".32" stop-color="#4b3766"/><stop offset=".56" stop-color="#8f5779"/><stop offset=".72" stop-color="#d08a85"/><stop offset=".84" stop-color="#f0b393"/><stop offset="1" stop-color="#f7d1ac"/>
</linearGradient>
<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c5378"/><stop offset="1" stop-color="#5d3e62"/></linearGradient>
<linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3357"/><stop offset="1" stop-color="#352441"/></linearGradient>
<linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#251a35"/><stop offset="1" stop-color="#150f22"/></linearGradient>
<radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6dc"/><stop offset=".55" stop-color="#ffe2b2"/><stop offset="1" stop-color="#ffc98d" stop-opacity=".2"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#0b0710" stop-opacity="0"/><stop offset="1" stop-color="#0b0710" stop-opacity=".6"/></radialGradient>`;
  let body = `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  body += scatter(60, 12, w, h, { min: 0.4, max: 1.4, op: [0.15, 0.75], yMax: 620 });
  body += sparkles(7, 6, w, 620, { size: [2, 6], op: [0.3, 0.8] });
  body += `<circle cx="668" cy="690" r="210" fill="#ffd9a5" opacity=".28" filter="url(#b80)"/>`;
  body += `<circle cx="668" cy="690" r="88" fill="url(#sun)"/>`;
  body += `<circle cx="668" cy="690" r="88" fill="none" stroke="#fff0cf" stroke-opacity=".4"/>`;
  // far ridge
  body += `<path d="M0 774L88 726 168 756 268 690 352 748 470 706 566 760 650 738 760 776 870 730 1000 768V1000H0Z" fill="url(#far)" opacity=".9"/>`;
  // mist
  body += `<path d="M0 800C200 780 340 824 520 802 700 780 860 810 1000 794V858C820 872 680 838 500 858 320 878 160 856 0 866Z" fill="#f3c4b0" opacity=".22" filter="url(#b30)"/>`;
  // mid ridge
  body += `<path d="M0 890L120 836 232 886 330 820 430 872 540 828 660 892 790 840 900 878 1000 846V1030H0Z" fill="url(#mid)"/>`;
  // road
  body += `<path d="M420 1250C470 1100 560 992 646 872L684 884C596 1010 520 1120 486 1250Z" fill="#e8b795" opacity=".2"/>`;
  body += `<path d="M446 1250C492 1112 574 1000 662 884" stroke="#ffd9b4" stroke-opacity=".22" stroke-width="3" stroke-dasharray="14 20"/>`;
  // near ridge
  body += `<path d="M0 1006C150 960 300 992 430 962 570 930 700 970 830 948 900 936 960 944 1000 956V1250H0Z" fill="url(#near)"/>`;
  // pines
  const pine = (x, y, s, o) => `<path d="M${x} ${y}l${-18 * s} ${30 * s}h${10 * s}l${-14 * s} ${26 * s}h${14 * s}l${-16 * s} ${34 * s}h${48 * s}l${-16 * s} ${-34 * s}h${14 * s}l${-14 * s} ${-26 * s}h${10 * s}Z" fill="#0f0a18" opacity="${o}"/>`;
  body += pine(70, 980, 1.6, 0.9) + pine(140, 1010, 1.2, 0.85) + pine(920, 972, 1.8, 0.9) + pine(860, 1010, 1.1, 0.8);
  body += `<path d="M210 300c14-12 26-12 38 0M268 268c11-9 20-9 30 0" stroke="#2a1c3a" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>`;
  body += `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;
  writeFileSync(out("public/images/moments/02-first-trip.svg"), svg(w, h, body, defs));
}

/* 03 — rain */
{
  const w = 1000, h = 1250;
  const defs = momentDefs + `
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a26"/><stop offset=".7" stop-color="#1a2231"/><stop offset="1" stop-color="#0e1119"/></linearGradient>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2236"/><stop offset=".55" stop-color="#262a44"/><stop offset="1" stop-color="#3b3048"/></linearGradient>
<linearGradient id="sill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2b3f"/><stop offset="1" stop-color="#231a2b"/></linearGradient>
<linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d2f"/><stop offset="1" stop-color="#120d19"/></linearGradient>
<radialGradient id="lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffcf9a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf9a" stop-opacity="0"/></radialGradient>
<clipPath id="win"><path d="M120 862V330a380 250 0 0 1 760 0v532Z"/></clipPath>`;
  let body = `<rect width="${w}" height="${h}" fill="url(#wall)"/>`;
  body += `<rect width="${w}" height="${h}" fill="#0b0f16" opacity=".25"/>`;
  // outside glow
  body += `<g clip-path="url(#win)"><rect x="120" y="0" width="760" height="880" fill="url(#night)"/>`;
  const rand = rnd(41);
  const bok = [[260, 520, 54, "#ffc98f"], [320, 620, 34, "#ffb08f"], [430, 470, 66, "#b9a4ff"], [520, 560, 28, "#ffd7a8"], [640, 500, 48, "#ff9fae"], [720, 610, 36, "#c9b8ff"], [810, 470, 60, "#ffb98f"], [560, 700, 30, "#ffe0ae"], [380, 720, 40, "#a99bff"], [700, 430, 26, "#ffd0c2"]];
  bok.forEach(([x, y, r, c], i) => {
    body += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".28" filter="url(#b10)"/>`;
    body += `<circle cx="${x}" cy="${y}" r="${r * 0.35}" fill="${c}" opacity=".3" filter="url(#b4)"/>`;
  });
  // rain inside window
  for (let i = 0; i < 80; i++) {
    const x = 120 + rand() * 760, y = 40 + rand() * 820, l = 26 + rand() * 90;
    body += `<path d="M${r2(x)} ${r2(y)}l-6 ${r2(l)}" stroke="#dfeaff" stroke-opacity="${0.06 + rand() * 0.16}" stroke-width="${0.8 + rand() * 1.2}" stroke-linecap="round"/>`;
  }
  body += `</g>`;
  // window frame
  body += `<path d="M120 862V330a380 250 0 0 1 760 0v532Z" fill="none" stroke="#2a2032" stroke-width="28"/>`;
  body += `<path d="M496 80v782M120 430h760" stroke="#2a2032" stroke-width="14"/>`;
  body += `<path d="M120 862V330a380 250 0 0 1 760 0v532" fill="none" stroke="#6f5b7c" stroke-opacity=".35" stroke-width="2"/>`;
  body += `<rect x="120" y="862" width="760" height="10" fill="#503c58" opacity=".8"/>`;
  body += `<rect x="70" y="880" width="860" height="46" rx="6" fill="url(#sill)"/>`;
  body += `<path d="M70 880h860" stroke="#8a6f93" stroke-opacity=".35" stroke-width="2"/>`;
  body += `<rect y="926" width="1000" height="324" fill="url(#table)"/>`;
  body += `<ellipse cx="260" cy="1140" rx="300" ry="180" fill="url(#lamp)" filter="url(#b80)"/>`;
  // plant
  body += `<path d="M858 926c0-52 14-92 40-126M866 926c-10-44-24-70-52-92M870 926c18-38 38-56 62-66" stroke="#142019" stroke-width="4"/>`;
  body += `<ellipse cx="898" cy="792" rx="22" ry="40" transform="rotate(-18 898 792)" fill="#1c2e25"/>`;
  body += `<ellipse cx="812" cy="826" rx="18" ry="34" transform="rotate(24 812 826)" fill="#182a21"/>`;
  body += `<ellipse cx="934" cy="854" rx="16" ry="30" transform="rotate(-40 934 854)" fill="#1f3329"/>`;
  body += `<path d="M842 926h44l-6 60h-32z" fill="#2b2030"/>`;
  // cups
  const cup = (x, y, s, color) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="62" ry="14" fill="#08060c" opacity=".45" filter="url(#b4)"/>
    <ellipse cx="0" cy="0" rx="56" ry="12" fill="${color}" opacity=".9"/>
    <path d="M-44 0c2 44 14 62 44 62s42-18 44-62Z" fill="${color}"/>
    <ellipse cx="0" cy="0" rx="44" ry="9" fill="#3a2630"/>
    <ellipse cx="0" cy="0" rx="44" ry="9" fill="none" stroke="#ffe4c2" stroke-opacity=".35"/>
    <path d="M44 12c22-2 26 30 2 34" stroke="${color}" stroke-width="7" fill="none"/>
    <path d="M-30 8c-2 20 4 34 12 44" stroke="#ffe8cf" stroke-opacity=".25" stroke-width="2"/>
  </g>`;
  body += cup(330, 816, 1.1, "#e6d3c4");
  body += cup(610, 822, 0.9, "#cdb8d8");
  body += `<path d="M320 772c-14-26 8-38-4-62M350 768c-12-20 6-30-2-48" stroke="#ffead4" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>`;
  body += `<path d="M600 782c-12-22 6-32-2-50" stroke="#ffead4" stroke-opacity=".18" stroke-width="2.4" stroke-linecap="round"/>`;
  // condensation
  for (let i = 0; i < 26; i++) {
    const x = 140 + rand() * 720, y = 120 + rand() * 680;
    body += `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(1.5 + rand() * 3)}" ry="${r2(2.5 + rand() * 5)}" fill="#e8f1ff" opacity="${r2(0.06 + rand() * 0.1)}"/>`;
    if (rand() > 0.7) body += `<path d="M${r2(x)} ${r2(y + 6)}v${r2(10 + rand() * 26)}" stroke="#e8f1ff" stroke-opacity=".07"/>`;
  }

  // lamp
  body += `<ellipse cx="168" cy="1090" rx="310" ry="220" fill="url(#lamp)" filter="url(#b80)"/>`;
  body += `<ellipse cx="150" cy="926" rx="52" ry="9" fill="#2a1d2f"/>`;
  body += `<path d="M150 926v54" stroke="#3a2b3f" stroke-width="7"/>`;
  body += `<path d="M96 1030h108l-20-50H116z" fill="#c99f6d"/>`;
  body += `<path d="M96 1030h108" stroke="#ffe3b4" stroke-opacity=".55" stroke-width="2"/>`;
  body += `<ellipse cx="150" cy="1032" rx="54" ry="8" fill="#ffdfae" opacity=".5" filter="url(#b4)"/>`;
  body += `<path d="M108 1042h84" stroke="#4a3547" stroke-width="2" opacity=".5"/>`;

  // open notebook
  body += `<g transform="rotate(-4 460 1128)">
    <path d="M330 1104c42-14 82-14 124 0v74H330Z" fill="#efe0cd"/>
    <path d="M454 1104c42-14 82-14 124 0v74H454Z" fill="#e5d2bc"/>
    <path d="M454 1104v74" stroke="#b0947c" stroke-width="1.6"/>
    <path d="M360 1122h68M360 1136h58M360 1150h64M482 1122h64M482 1136h54M482 1150h60" stroke="#b9a18b" stroke-opacity=".5" stroke-width="2"/>
  </g>`;
  body += `<path d="M600 1148l52-10" stroke="#c9a06d" stroke-width="4" stroke-linecap="round"/>`;

  // glass reflection streaks
  for (let i = 0; i < 12; i++) {
    const x = 120 + rand() * 760, y = 100 + rand() * 700;
    body += `<path d="M${r2(x)} ${r2(y)}l-10 ${60 + rand() * 120}" stroke="#fff" stroke-opacity=".04" stroke-width="6" stroke-linecap="round"/>`;
  }
  writeFileSync(out("public/images/moments/03-rain.svg"), svg(w, h, body, defs));
}

/* 04 — laugh */
{
  const w = 1000, h = 1250;
  const defs = momentDefs + `
<radialGradient id="warm" cx="50%" cy="66%" r="70%">
  <stop offset="0" stop-color="#ffd9ad"/><stop offset=".28" stop-color="#f2a9a4"/><stop offset=".56" stop-color="#a05f80"/><stop offset=".8" stop-color="#432a4c"/><stop offset="1" stop-color="#22152f"/>
</radialGradient>
<radialGradient id="vig" cx="50%" cy="55%" r="70%"><stop offset=".55" stop-color="#160b1c" stop-opacity="0"/><stop offset="1" stop-color="#160b1c" stop-opacity=".62"/></radialGradient>
<linearGradient id="rib1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd7b0" stop-opacity="0"/><stop offset=".5" stop-color="#fff0da" stop-opacity=".65"/><stop offset="1" stop-color="#ffb3c8" stop-opacity="0"/></linearGradient>
<linearGradient id="rib2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdbcff" stop-opacity="0"/><stop offset=".5" stop-color="#ffd9e5" stop-opacity=".5"/><stop offset="1" stop-color="#fff0da" stop-opacity="0"/></linearGradient>`;
  let body = `<rect width="${w}" height="${h}" fill="url(#warm)"/>`;
  const rand = rnd(19);
  // rays
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const len = 700;
    body += `<path d="M500 780L${r2(500 + Math.cos(a - 0.03) * len)} ${r2(780 + Math.sin(a - 0.03) * len)}L${r2(500 + Math.cos(a + 0.03) * len)} ${r2(780 + Math.sin(a + 0.03) * len)}Z" fill="#ffe3bd" opacity=".045"/>`;
  }
  body += `<circle cx="500" cy="780" r="360" fill="#ffd6a8" opacity=".18" filter="url(#b80)"/>`;
  body += scatter(46, 7, w, h, { min: 0.6, max: 2.2, colors: ["#fff1d8", "#ffc9d8", "#cdbcff", "#ffe0a8"], op: [0.15, 0.6], yMax: 1100 });
  // bokeh
  [[180, 330, 70], [820, 260, 90], [700, 560, 46], [300, 620, 54], [880, 760, 60], [120, 880, 80]].forEach(([x, y, r]) => {
    body += `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe0bd" opacity=".1" filter="url(#b30)"/>`;
  });
  // confetti
  const colors = ["#fff2da", "#ffb3c8", "#c9b8ff", "#b9e8d2", "#ffd48a", "#ff8fa8"];
  for (let i = 0; i < 110; i++) {
    const x = rand() * w, y = rand() * 1120;
    const c = colors[Math.floor(rand() * colors.length)];
    const kind = rand();
    const rot = rand() * 360;
    if (kind < 0.45) {
      body += `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(5 + rand() * 9)}" height="${r2(10 + rand() * 16)}" rx="2" fill="${c}" opacity="${r2(0.35 + rand() * 0.5)}" transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})"/>`;
    } else if (kind < 0.78) {
      body += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(2 + rand() * 4)}" fill="${c}" opacity="${r2(0.35 + rand() * 0.5)}"/>`;
    } else {
      body += star4(x, y, 4 + rand() * 8, c, 0.4 + rand() * 0.5, rot);
    }
  }
  // ripples of laughter
  body += `<circle cx="500" cy="760" r="150" fill="none" stroke="#ffe9cc" stroke-opacity=".14" stroke-dasharray="2 14"/>`;
  body += `<circle cx="500" cy="760" r="230" fill="none" stroke="#ffe9cc" stroke-opacity=".09" stroke-dasharray="2 18"/>`;
  body += `<circle cx="500" cy="760" r="320" fill="none" stroke="#ffe9cc" stroke-opacity=".06" stroke-dasharray="2 22"/>`;
  body += `<circle cx="500" cy="760" r="120" fill="#ffe3bd" opacity=".22" filter="url(#b30)"/>`;
  body += `<path d="M120 880C300 700 470 990 880 700" stroke="url(#rib1)" stroke-width="3" stroke-linecap="round"/>`;
  body += `<path d="M170 720C380 940 620 600 850 840" stroke="url(#rib2)" stroke-width="2" stroke-linecap="round"/>`;
  body += `<path d="M230 1020C420 900 640 1080 800 920" stroke="url(#rib1)" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
  body += star4(500, 760, 46, "#fff0da", 0.13);
  body += star4(500, 760, 20, "#fff5e6", 0.3);
  body += sparkles(10, 27, w, 1150, { size: [3, 9], colors: ["#fff2da", "#ffc9d8", "#cdbcff"] });
  body += `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;
  writeFileSync(out("public/images/moments/04-laugh.svg"), svg(w, h, body, defs));
}

/* 05 — sunday */
{
  const w = 1000, h = 1250;
  const defs = momentDefs + `
<linearGradient id="wall" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f8eee4"/><stop offset=".6" stop-color="#f0ddce"/><stop offset="1" stop-color="#e7cbb9"/></linearGradient>
<linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b6a1"/><stop offset=".5" stop-color="#cfa68f"/><stop offset="1" stop-color="#b78a76"/></linearGradient>
<linearGradient id="sunpatch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8e6" stop-opacity=".9"/><stop offset="1" stop-color="#fff1d2" stop-opacity="0"/></linearGradient>
<linearGradient id="cup" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf1"/><stop offset=".55" stop-color="#f2e4d6"/><stop offset="1" stop-color="#dcc4b4"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4434"/><stop offset=".35" stop-color="#b1785a"/><stop offset=".55" stop-color="#e8cdb6"/><stop offset="1" stop-color="#f4e4d4"/></linearGradient>`;
  let body = `<rect width="${w}" height="${h}" fill="url(#wall)"/>`;
  // window light
  body += `<path d="M560 0H1000V730L360 1250H60Z" fill="url(#sunpatch)" opacity=".85"/>`;
  body += `<path d="M640 0h54v700l-470 400h-80Z" fill="#fff7e3" opacity=".28" filter="url(#b30)"/>`;
  body += `<path d="M760 0h20v620l-300 250h-40Z" fill="#d9b49b" opacity=".12" filter="url(#b30)"/>`;
  body += `<rect y="842" width="${w}" height="408" fill="url(#table)"/>`;
  body += `<path d="M0 842h1000" stroke="#a97f6c" stroke-opacity=".45" stroke-width="2"/>`;
  body += `<path d="M0 842h1000" stroke="#fff3e2" stroke-opacity=".5" stroke-width="1" transform="translate(0 3)"/>`;
  // table light pool
  body += `<ellipse cx="690" cy="1060" rx="360" ry="170" fill="#fff4dd" opacity=".33" filter="url(#b80)"/>`;
  // shadows
  body += `<ellipse cx="400" cy="1010" rx="190" ry="34" fill="#7a5245" opacity=".22" filter="url(#b10)"/>`;
  body += `<ellipse cx="690" cy="1075" rx="150" ry="26" fill="#7a5245" opacity=".2" filter="url(#b10)"/>`;
  body += `<ellipse cx="270" cy="804" rx="120" ry="22" fill="#7a5245" opacity=".18" filter="url(#b30)"/>`;
  // vase + stems
  body += `<path d="M258 900c-24-76-8-132 18-178M262 900c10-84 30-128 62-158M260 900c-34-58-55-90-92-104" stroke="#6d7a5c" stroke-width="4" fill="none"/>`;
  body += `<g fill="#c9a7c4"><circle cx="276" cy="716" r="17"/><circle cx="264" cy="730" r="14"/><circle cx="290" cy="728" r="12"/></g>`;
  body += `<g fill="#e9c9a2"><circle cx="330" cy="742" r="15"/><circle cx="316" cy="754" r="12"/><circle cx="344" cy="754" r="11"/></g>`;
  body += `<g fill="#b7a8d8"><circle cx="168" cy="794" r="14"/><circle cx="154" cy="806" r="11"/><circle cx="182" cy="806" r="10"/></g>`;
  body += `<path d="M228 890h68l-8 92c-1 12-10 20-22 20h-8c-12 0-21-8-22-20z" fill="#d8c0cc"/>`;
  body += `<path d="M234 902h56" stroke="#b79aa9" stroke-width="2" opacity=".7"/>`;
  body += `<ellipse cx="262" cy="890" rx="34" ry="9" fill="#e8d4dc"/>`;
  // cup
  body += `<g>
    <ellipse cx="400" cy="1006" rx="112" ry="24" fill="#b98d76"/>
    <ellipse cx="400" cy="1000" rx="112" ry="24" fill="#f3e6d8"/>
    <path d="M330 866h140l-14 116c-1 12-12 21-24 21h-64c-12 0-23-9-24-21z" fill="url(#cup)"/>
    <ellipse cx="400" cy="866" rx="70" ry="16" fill="#efe0d2"/>
    <ellipse cx="400" cy="866" rx="56" ry="11" fill="#6b4434"/>
    <ellipse cx="400" cy="864" rx="56" ry="11" fill="none" stroke="#f7ecdf" stroke-width="2"/>
    <path d="M468 888c46-6 50 66 4 72" stroke="#e9d6c6" stroke-width="12" fill="none"/>
    <path d="M344 886c-2 34 3 62 12 82" stroke="#fffaf1" stroke-opacity=".7" stroke-width="5"/>
    <path d="M438 890c2 30-2 54-8 70" stroke="#c9ab98" stroke-opacity=".5" stroke-width="3"/>
  </g>`;
  // steam
  body += `<path d="M368 812c-20-36 14-50-4-88M412 806c-16-30 12-44-2-76" stroke="#fffaf0" stroke-opacity=".5" stroke-width="4" stroke-linecap="round" filter="url(#b4)"/>`;
  // glass latte
  body += `<g>
    <ellipse cx="670" cy="1074" rx="92" ry="20" fill="#a87f6b" opacity=".8"/>
    <path d="M604 936h132l-12 122c-1 10-10 17-20 17h-68c-10 0-19-7-20-17z" fill="#e8d4bd" opacity=".55"/>
    <path d="M606 968h128l-10 90c-1 10-10 17-20 17h-68c-10 0-19-7-20-17z" fill="url(#glass)" opacity=".9"/>
    <ellipse cx="670" cy="968" rx="64" ry="12" fill="#f5e7d6"/>
    <ellipse cx="670" cy="968" rx="50" ry="9" fill="#c79772"/>
    <ellipse cx="670" cy="966" rx="50" ry="9" fill="none" stroke="#fff6e7" stroke-opacity=".6"/>
    <path d="M610 942h120" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
    <path d="M626 984l-4 72" stroke="#fff" stroke-opacity=".3" stroke-width="5"/>
  </g>`;
  body += `<path d="M648 912c-12-28 10-38-2-64" stroke="#fffaf0" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" filter="url(#b4)"/>`;
  // book
  body += `<g transform="rotate(6 780 1100)">
    <rect x="700" y="1044" width="210" height="54" rx="5" fill="#b5654f"/>
    <rect x="706" y="1038" width="198" height="54" rx="4" fill="#f6ead9"/>
    <path d="M724 1056h150M724 1070h118" stroke="#c1a58e" stroke-width="3"/>
  </g>`;
  // crumbs + spoon
  body += `<ellipse cx="520" cy="1082" rx="7" ry="3" fill="#a87a5f" opacity=".6"/><ellipse cx="545" cy="1094" rx="4" ry="2" fill="#a87a5f" opacity=".5"/>`;
  body += `<path d="M790 1006c26 8 44 24 56 48" stroke="#cbb2a1" stroke-width="5" stroke-linecap="round"/>`;
  // window shadows
  body += `<path d="M700 0h44v610L494 768h-36Z" fill="#b58e78" opacity=".08" filter="url(#b30)"/>`;
  body += `<path d="M854 0h22v470L726 570h-22Z" fill="#b58e78" opacity=".06" filter="url(#b30)"/>`;
  body += `<path d="M566 0h16v786l-206 146h-18Z" fill="#b58e78" opacity=".05" filter="url(#b30)"/>`;
  // dust motes
  for (let i = 0; i < 34; i++) {
    const x = 420 + Math.random() * 560, y = 40 + Math.random() * 780;
    body += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(0.8 + Math.random() * 2)}" fill="#fff7e6" opacity="${r2(0.25 + Math.random() * 0.45)}"/>`;
  }
  // hanging branch
  body += `<path d="M150 -10c18 76 -12 150 14 238M164 56c-30 16-42 42-40 72M170 130c28 10 44 34 46 62" stroke="#8d9a72" stroke-width="2"/>`;
  body += `<ellipse cx="116" cy="120" rx="20" ry="9" transform="rotate(-28 116 120)" fill="#a9b58c"/>`;
  body += `<ellipse cx="112" cy="148" rx="17" ry="8" transform="rotate(-38 112 148)" fill="#93a077"/>`;
  body += `<ellipse cx="218" cy="188" rx="20" ry="9" transform="rotate(24 218 188)" fill="#a9b58c"/>`;
  body += `<ellipse cx="224" cy="216" rx="16" ry="8" transform="rotate(32 224 216)" fill="#93a077"/>`;
  // table edge
  body += `<path d="M0 1196h1000v54H0Z" fill="#a87b66" opacity=".28"/>`;
  body += `<path d="M0 1196h1000" stroke="#8f6552" stroke-opacity=".3" stroke-width="2"/>`;
  // linen
  body += `<path d="M300 1058c54-16 118-12 168 6 18 6 20 22 2 26-58 12-126 10-178-4-16-4-14-20 8-28Z" fill="#f7ecdd" opacity=".55"/>`;
  body += `<rect width="${w}" height="${h}" fill="#3a2018" opacity=".02"/>`;
  writeFileSync(out("public/images/moments/05-sunday.svg"), svg(w, h, body, defs));
}

/* 06 — after */
{
  const w = 1000, h = 1250;
  const defs = momentDefs + `
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#100c1d"/><stop offset=".32" stop-color="#251a44"/><stop offset=".56" stop-color="#553a6a"/><stop offset=".74" stop-color="#9c5f7e"/><stop offset=".86" stop-color="#d9948c"/><stop offset="1" stop-color="#f3c0a2"/>
</linearGradient>
<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f2c55"/><stop offset="1" stop-color="#2a1d3e"/></linearGradient>
<linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1430"/><stop offset="1" stop-color="#0a0712"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f5c6a4"/><stop offset=".5" stop-color="#eab6c8"/><stop offset="1" stop-color="#b7a8f5"/></linearGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd6a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffd6a0" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="50%" cy="48%" r="74%"><stop offset=".55" stop-color="#07050c" stop-opacity="0"/><stop offset="1" stop-color="#07050c" stop-opacity=".55"/></radialGradient>
<mask id="c6"><rect width="1000" height="1250" fill="#fff"/><circle cx="830" cy="404" r="40" fill="#000"/></mask>`;
  let body = `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  body += scatter(90, 14, w, h, { min: 0.4, max: 1.7, op: [0.15, 0.9], yMax: 900 });
  body += sparkles(12, 21, w, 900, { size: [2, 8], op: [0.4, 0.95] });
  // heart constellation above them
  body += `<ellipse cx="668" cy="244" rx="120" ry="96" fill="url(#glow)" opacity=".16" filter="url(#b30)"/>`;
  const heart = [[650, 300], [590, 226], [632, 188], [668, 206], [704, 188], [744, 226], [686, 300]];
  for (let i = 0; i < heart.length; i++) {
    const a = heart[i], b = heart[(i + 1) % heart.length];
    body += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#efdcff" stroke-opacity=".4"/>`;
  }
  heart.forEach(([x, y]) => { body += dot(x, y, 2.4, "#fff6ff", 0.95) + star4(x, y, 5, "#f6e9ff", 0.85); });
  // shooting star
  body += `<path d="M180 240L292 158" stroke="#fff2e4" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`;
  body += `<path d="M180 240L240 198" stroke="#fff2e4" stroke-opacity=".22" stroke-width="6" stroke-linecap="round" filter="url(#b4)"/>`;
  body += star4(182, 240, 5, "#fff5e8", 0.95);
  // crescent
  body += `<circle cx="810" cy="420" r="46" fill="#ffe9d2" opacity=".8" mask="url(#c6)"/>`;
  // hills
  body += `<path d="M0 862C170 820 320 838 470 872 630 908 790 856 1000 818V1250H0Z" fill="url(#far)"/>`;
  body += `<path d="M0 1002C190 952 360 986 520 1014 700 1046 860 1002 1000 968V1250H0Z" fill="url(#near)"/>`;
  // haze at horizon
  body += `<ellipse cx="500" cy="880" rx="520" ry="70" fill="#ffc9a4" opacity=".28" filter="url(#b80)"/>`;
  // figures
  body += `<g fill="#0c0814">
    <path d="M392 1032c0-30 22-50 48-50s48 20 48 50l6 44c2 18-10 30-28 30h-52c-18 0-30-12-28-30z"/>
    <circle cx="440" cy="954" r="30"/>
    <path d="M414 948c-12 44 4 76 30 90-34 2-56-22-56-52 0-22 12-38 26-38z"/>
    <path d="M512 1038c0-27 20-45 43-45s43 18 43 45l5 38c2 16-9 27-25 27h-46c-16 0-27-11-25-27z"/>
    <circle cx="555" cy="966" r="27"/>
  </g>`;
  body += `<path d="M392 1032c0-30 22-50 48-50s48 20 48 50" fill="none" stroke="url(#rim)" stroke-opacity=".55" stroke-width="2"/>`;
  body += `<path d="M512 1038c0-27 20-45 43-45s43 18 43 45" fill="none" stroke="url(#rim)" stroke-opacity=".5" stroke-width="1.8"/>`;
  body += `<path d="M488 1024c16-10 32-10 48 0" stroke="#ffd9b8" stroke-opacity=".6" stroke-width="2"/>`;
  // foreground mound grounds them
  body += `<path d="M210 1112C320 1078 430 1098 520 1112 640 1130 760 1102 860 1084V1250H210Z" fill="#090611"/>`;
  body += `<path d="M210 1112C320 1078 430 1098 520 1112 640 1130 760 1102 860 1084" fill="none" stroke="#7c5d8e" stroke-opacity=".2"/>`;
  // grass
  for (let i = 0; i < 26; i++) {
    const x = 240 + Math.random() * 560, y = 1160 + Math.random() * 80;
    body += `<path d="M${r2(x)} ${r2(y)}c${r2(-2 - Math.random() * 4)} ${r2(-8 - Math.random() * 12)} ${r2(2 + Math.random() * 6)} ${r2(-14 - Math.random() * 14)} ${r2(4 + Math.random() * 8)} ${r2(-20 - Math.random() * 18)}" stroke="#1a1024" stroke-width="1.6"/>`;
  }
  // lantern
  body += `<circle cx="330" cy="1078" r="96" fill="url(#glow)" opacity=".6" filter="url(#b30)"/>`;
  body += `<ellipse cx="330" cy="1112" rx="52" ry="10" fill="#ffb877" opacity=".18" filter="url(#b10)"/>`;
  body += `<rect x="318" y="1042" width="24" height="46" rx="5" fill="#ffd39a"/>`;
  body += `<rect x="315" y="1038" width="30" height="7" rx="3" fill="#3a2630"/>`;
  body += `<rect x="315" y="1086" width="30" height="7" rx="3" fill="#3a2630"/>`;
  body += `<path d="M318 1038c0-12 5-18 12-18s12 6 12 18" fill="none" stroke="#3a2630" stroke-width="3"/>`;
  body += `<path d="M322 1048v32M338 1048v32" stroke="#e6a463" stroke-opacity=".55" stroke-width="1.4"/>`;
  body += `<path d="M330 1020v-8" stroke="#3a2630" stroke-width="2.5"/>`;
  // fireflies
  for (let i = 0; i < 16; i++) {
    const x = 240 + Math.random() * 560, y = 900 + Math.random() * 220;
    body += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(5 + Math.random() * 7)}" fill="#ffd08a" opacity=".12" filter="url(#b4)"/>`;
    body += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(1 + Math.random() * 1.6)}" fill="#ffe3ad" opacity="${r2(0.5 + Math.random() * 0.45)}"/>`;
  }
  body += star4(700, 604, 6, "#ffe8d8", 0.9);
  body += `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;
  writeFileSync(out("public/images/moments/06-after.svg"), svg(w, h, body, defs));
}

console.log("artwork written");
