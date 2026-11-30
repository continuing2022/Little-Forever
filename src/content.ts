/**
 * ─────────────────────────────────────────────────────────────
 *  LITTLE FOREVER — CONTENT
 *  Everything you might want to change lives in this file.
 *  Search for  ✎  to find the placeholders.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Browser tab + social title */
  title: "Little Forever — for 小月亮",
  description:
    "A little forever made of stardust, late-night talks and one very loved girl.",
  lang: "zh-CN",
  /** ✎ her name (or nickname) — used all over the site */
  her: "小月亮",
  /** ✎ your name (or nickname) — used for the signature */
  me: "阿星",
  /** ✎ the year you met, shown in small caps */
  since: "2023",
  /** the wordmark in the top left */
  mark: "u&i",
  tagline: ["Made of stardust.", "Made of us."],
  /** ✎ where you are — lower right of the hero */
  city: "HANGZHOU, CN",
  /** ✎ three (very true) facts about you two */
  heroFacts: ["LAUGHTER", "COFFEE", "LATE NIGHTS"],
};

export const nav = [
  { label: "Story", href: "#story", count: "03" },
  { label: "Moments", href: "#moments", count: "06" },
  { label: "About", href: "#about" },
  { label: "Letter", href: "#letter" },
];

export const intro = {
  eyebrow: "FOR MY FAVORITE PERSON",
  title: "A little",
  titleAccent: "forever.",
  statusLabel: "GATHERING STARLIGHT",
  footer: "A LITTLE FOREVER, READY TO UNFOLD.",
  ready: "READY",
  skip: "Skip intro",
  enter: "Click anywhere to unfold",
};

export const hero = {
  eyebrow: `LITTLE FOREVER — FOR ${site.her}`,
  /** the big three-line headline. `accent: true` gives the lavender italic */
  title: [
    { text: "Every day" },
    { text: "with you is" },
    { text: "a little magic.", accent: true },
  ],
  lead: "那些说不完的喜欢，藏在星星和晚风里。谢谢你，成为我普通日子里的光。",
  primaryCta: { label: "Explore our story", href: "#story" },
  secondaryCta: { label: "我们的故事", href: "#moments" },
  portrait: {
    image: "/images/portrait.svg",
    alt: "An illustration of a girl made of starlight, standing in front of the moon",
    overline: "THE GIRL BEHIND THE MAGIC",
    caption: `${site.her} — MY FAVORITE PERSON`,
    magicLabel: "Release the magic",
    lightsLabel: "Turn on the lights",
    lightsLabelOn: "Turn off the lights",
  },
  scrollHint: "SCROLL TO UNFOLD",
  chapters: [
    { id: "01", label: "THE BEGINNING" },
    { id: "02", label: "THE MIDDLE" },
    { id: "03", label: "THE FOREVER" },
  ],
};

export const story = {
  eyebrow: "01 — OUR STORY",
  chapters: [
    {
      id: "01",
      label: "THE BEGINNING · WHERE IT ALL STARTED",
      title: ["The day", "I met you."],
      accentLine: 1,
      body: "2023 年的春天，你走进来，像一束刚好落在桌上的光。后来的每一次心动，都从那一天开始。",
      meta: "01 — THE BEGINNING",
    },
    {
      id: "02",
      label: "THE MIDDLE · ORDINARY DAYS",
      title: ["Everyday,", "with you."],
      accentLine: 1,
      body: "一起吃饭、散步、看很晚的电影。原来最喜欢的生活，就是把这些普通的小事，和你重复很多很多遍。",
      meta: "02 — THE MIDDLE",
    },
    {
      id: "03",
      label: "THE FOREVER · STILL CHOOSING YOU",
      title: ["And all the", "years after."],
      accentLine: 1,
      body: "如果时间是一条很长很长的河，我想和你一起，慢慢地、一直一直地走下去。",
      meta: "03 — THE FOREVER",
      cta: { label: "Read my letter", href: "#letter" },
    },
  ],
};

export const manifesto = {
  eyebrow: "A LITTLE MANIFESTO",
  /** each line is animated word by word */
  lines: [
    { text: "Some people are", accent: false },
    { text: "a moment.", accent: false },
    { text: "You are a", accent: false },
    { text: "whole universe.", accent: true },
  ],
  note: "一半是心动，一半是心安。",
  orbitNote: "and i'd choose you · in every lifetime",
};

export const ribbon = [
  "MADE OF STARDUST",
  "MADE OF US",
  "IN EVERY UNIVERSE",
  "STILL CHOOSING YOU",
  "A LITTLE FOREVER",
];

export const moments = {
  eyebrow: "02 — MOMENTS",
  title: ["A few frames", "I keep replaying."],
  intro: "相册里存了很多风景，但每一张里，都有你。",
  counterLabel: "MOMENTS",
  hint: "SCROLL OR DRAG",
  items: [
    {
      id: "01",
      image: "/images/moments/01-first-hello.svg",
      alt: "Two glowing stars reaching towards each other under a crescent moon",
      category: "THE BEGINNING",
      title: "The First Hello",
      titleCn: "第一次说你好",
      caption: "两个人在同一片星空下抬头，故事就开始了。",
      date: "2023.04.08",
      place: "the beginning",
    },
    {
      id: "02",
      image: "/images/moments/02-first-trip.svg",
      alt: "Layered lavender mountains at dusk with a tiny road",
      category: "OUR FIRST TRIP",
      title: "Somewhere New",
      titleCn: "第一次一起旅行",
      caption: "导航迷了路，但和你在一起，走错路也很好。",
      date: "2023.10.02",
      place: "somewhere new",
    },
    {
      id: "03",
      image: "/images/moments/03-rain.svg",
      alt: "A rainy window with city lights and two cups on the sill",
      category: "RAINY DAYS",
      title: "Rain, Together",
      titleCn: "一起躲雨的下午",
      caption: "雨下得很大，我们在一把伞下笑得很大声。",
      date: "2024.06.21",
      place: "our window",
    },
    {
      id: "04",
      image: "/images/moments/04-laugh.svg",
      alt: "A warm burst of confetti and starlight",
      category: "THE LAUGH",
      title: "You, Laughing",
      titleCn: "你笑起来的样子",
      caption: "你一笑，我就觉得今天所有的事都值得。",
      date: "2024.12.31",
      place: "everywhere",
    },
    {
      id: "05",
      image: "/images/moments/05-sunday.svg",
      alt: "Two coffee cups on a sunny Sunday morning table",
      category: "SLOW MORNINGS",
      title: "Sunday, 9:12",
      titleCn: "周末的早餐",
      caption: "咖啡凉了一半，阳光刚好落在你头发上。",
      date: "2025.03.16",
      place: "home",
    },
    {
      id: "06",
      image: "/images/moments/06-after.svg",
      alt: "Two small figures sitting under a vast starry sky",
      category: "EVERYTHING AFTER",
      title: "All the Years After",
      titleCn: "往后的每一天",
      caption: "还有好多地方没去，好多日子想和你一起过。",
      date: "2025 — ∞",
      place: "still with you",
    },
  ],
};

export const milestones = {
  eyebrow: "03 — MILESTONES",
  title: ["Us, in", "a timeline."],
  intro: "时间把普通的日子，慢慢酿成了我们。",
  count: "06 DATES, ONE STORY",
  items: [
    {
      date: "2023.04.08",
      title: "The day we met",
      titleCn: "第一次见面",
      note: "那天很普通，直到你出现。",
      image: "/images/moments/01-first-hello.svg",
    },
    {
      date: "2023.05.20",
      title: "Our first date",
      titleCn: "第一次约会",
      note: "紧张到忘记自己点了什么，只记得你一直在笑。",
      image: "/images/moments/04-laugh.svg",
    },
    {
      date: "2023.10.02",
      title: "Our first trip",
      titleCn: "第一次一起旅行",
      note: "第一次一起出发，从此地图上多了很多「我们」。",
      image: "/images/moments/02-first-trip.svg",
    },
    {
      date: "2024.02.14",
      title: "First Valentine's",
      titleCn: "第一个情人节",
      note: "花和手写的卡片，还有一句练习了很久的「我爱你」。",
      image: "/images/moments/03-rain.svg",
    },
    {
      date: "2025.05.20",
      title: "Two years of us",
      titleCn: "在一起两年",
      note: "还是会在人群里，第一眼就找到你。",
      image: "/images/moments/05-sunday.svg",
    },
    {
      date: "FOREVER",
      title: "To be continued…",
      titleCn: "未完待续",
      note: "接下来的每一页，都想和你一起写。",
      image: "/images/moments/06-after.svg",
    },
  ],
};

export const about = {
  eyebrow: "04 — THE GIRL BEHIND THE MAGIC",
  title: ["The girl", "behind the magic."],
  portrait: {
    image: "/images/constellation.svg",
    alt: "A heart-shaped constellation drawn in the night sky",
    vertical: "THE PERSON BEHIND THE MAGIC",
    caption: "上：我们看过的星空 · 下：还没写完的故事",
  },
  paragraphs: [
    "她会在下雨天把伞偏向我，会记得我不吃香菜，会把路边的小猫拍给我看。她的温柔不声张，却刚好填满我生活的每个角落。",
    "她也有很酷的一面：认真工作的时候、对喜欢的事眼睛发亮的时候、在人群里忽然回头找我的时候。每一次，我都觉得，喜欢她真是太好了。",
  ],
  signature: `— ${site.me}`,
  quote: "“她不是我生活的全部，但她让我的生活，全部都有了颜色。”",
  stats: [
    { value: "730+", label: "days together" },
    { value: "1,000+", label: "times I looked at you" },
    { value: "∞", label: "places left to go" },
  ],
  tags: ["coffee", "rainy days", "flowers", "late-night talks"],
};

export const reasons = {
  eyebrow: "05 — A FEW REASONS",
  title: ["Why you,", "out of everyone?"],
  intro: "如果一定要说理由，大概有这么多——",
  items: [
    {
      number: "01",
      title: "Your gentleness",
      titleCn: "你的温柔",
      body: "下雨天把伞偏向我，记得我不吃香菜，把路边的小猫拍给我看。你的温柔从来不声张，却刚好接住我所有的疲惫。",
    },
    {
      number: "02",
      title: "Your curiosity",
      titleCn: "你的好奇",
      body: "你总能把我以为普通的一天，过成一次小小的冒险。跟着你，连绕远路都像在旅行。",
    },
    {
      number: "03",
      title: "Your courage",
      titleCn: "你的勇敢",
      body: "你让我知道，喜欢一个人可以很坚定，也可以很安心。你向前走的样子，真的特别好看。",
    },
  ],
};

export const notes = {
  eyebrow: "06 — THINGS I WANT YOU TO KNOW",
  title: ["Questions,", "answered honestly."],
  intro: "有些话，想认真地回答你。",
  footer: "还有没问出口的，随时问我。",
  items: [
    {
      question: "What do I love most about you?",
      questionCn: "我最喜欢你什么？",
      answer:
        "喜欢你笑起来的样子，也喜欢你认真皱眉的样子。喜欢其实没有理由，但每条理由都是你。",
    },
    {
      question: "What was our first meeting like?",
      questionCn: "第一次见你是什么感觉？",
      answer: "像走进一间很亮的房间。后来才发现，不是房间亮，是你本身在发光。",
    },
    {
      question: "What happens when we argue?",
      questionCn: "我们吵架的时候呢？",
      answer:
        "我会先冷静，然后发现，比起赢，我更怕你不开心。所以我们和好吧，抱一下就好的那种。",
    },
    {
      question: "Where do you see us in ten years?",
      questionCn: "十年后的我们会是什么样？",
      answer:
        "大概还是这样：你在我旁边，我在给你倒水。只是猫可能多了一只，去过的地方多了一些。",
    },
    {
      question: "If you could wish for one thing?",
      questionCn: "如果只能许一个愿望？",
      answer:
        "希望你一直健康、快乐，做你想做的事。如果还能贪心一点，希望你一直在我身边。",
    },
  ],
};

export const letter = {
  eyebrow: "07 — A LETTER FOR YOU",
  title: ["I love you.", "In every universe."],
  lead: "有些话写在纸上，比说出口更认真。",
  cta: "Open the letter",
  meta: "写于每一个想你的晚上",
  modalTitle: "To my favorite person",
  modalDate: "Somewhere between midnight and sunrise",
  paragraphs: [
    "亲爱的小月亮：",
    "见字如面。写这封信的时候，窗外刚好有风，楼下的路灯把树影摇得很轻。我忽然想起第一次见你的那天——天气普通，街道普通，连我都很普通，可你出现以后，世界好像悄悄调亮了亮度。",
    "我不太擅长把喜欢说得漂亮。我只会记得你喝咖啡要少糖，记得你走累了会偷偷拽我的衣角，记得你笑到一半忽然看我一眼。那些很碎的瞬间，拼起来，就是我最舍不得的日常。",
    "谢谢你愿意把脆弱给我看，也谢谢你在我笨拙的时候，还愿意等我。和你在一起以后，我才明白，喜欢不是一场盛大的证明，而是很多很多次「我在」。",
    "以后也想和你一起做很多小事：逛很多次超市，做几顿不太成功的晚饭，在陌生的城市迷路，在熟悉的沙发上睡着。想把「我们」这个词，慢慢过成一辈子那么长。",
    "如果宇宙真的有很多个，我希望每一个宇宙里的我，都会一眼认出你，然后走向你。",
  ],
  signature: `永远爱你的，${site.me}`,
  ps: "P.S. 如果你正在读这封信，说明我又想你了。",
  close: "Close the letter",
  seal: "u&i",
};

export const footer = {
  eyebrow: "08 — SAY HI",
  title: "Let's make a little magic.",
  titleCn: "一起，把日子过成喜欢的样子。",
  cta: { label: "打开这封信", href: "#letter" },
  columns: [
    {
      title: "EXPLORE",
      links: [
        { label: "Our story", href: "#story" },
        { label: "Moments", href: "#moments" },
        { label: "About her", href: "#about" },
        { label: "Little notes", href: "#notes" },
      ],
    },
    {
      title: "THE LITTLE THINGS",
      links: [
        { label: "Our song", href: "#sound", action: "sound" },
        { label: "The photo album", href: "#moments" },
        { label: "The letter", href: "#letter" },
      ],
    },
  ],
  secretLabel: "COPY A SECRET",
  secrets: [
    "今天也想你了，比昨天多一点。",
    "你不用变得更好，你只要是你，就已经很好了。",
    "如果人生可以重来，我还是会在那天走向你。",
    "你是我所有普通日子里，最不普通的那一件。",
    "想和你一起，把「以后」两个字慢慢写完。",
  ],
  emailLabel: "EMAIL",
  email: "hello@littleforever.love",
  copyright: `© ${new Date().getFullYear()} LITTLE FOREVER · 小永远`,
  madeWith: "MADE WITH LOVE & A LITTLE MAGIC",
  backToTop: "BACK TO TOP",
  bigWord: "u&i",
};

export const sound = {
  title: "Our song",
  artist: "for you, always",
  on: "Sound on",
  off: "Sound off",
  panelTitle: "Sound & motion",
  panelNote: "音乐音量已经调低，适合边聊边看。",
  music: "Music",
  effects: "Little sounds",
  motion: "Reduce motion",
  motionNote: "关掉漂浮、星光和光标特效",
  close: "Close sound settings",
  tap: "tap anywhere for sound",
};

export const ui = {
  menu: "Menu",
  close: "Close",
  replay: "Replay intro",
  sound: "Sound",
  motion: "Motion",
  theme: "Theme",
  copied: "已复制 ✦",
  magic: "你是我最想收藏的那一点魔法 ✦",
  loading: "Loading",
  prev: "Previous",
  next: "Next",
  letterOpen: "The letter",
};
