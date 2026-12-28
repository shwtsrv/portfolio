const CONFIG = {
  completedSemesters: 1,

  firstName: "Shashwat",
  lastName: "Srivastava",

  tagline: "BTech CSE Core student at SRM KTR, Chennai, 2026-2030. From block-based code to C++ and Rust.",

  about: [
    "Shashwat Srivastava.",
    "I study computer science at SRM KTR, Chennai.",
    "Currently learning C++."
  ],

  know: ["C", "Java", "Python", "HTML", "CSS", "JavaScript"],
  learning: ["C++", "Rust"],

  email: "shshwt.srv@gmail.com",
  github: "https://github.com/shwtsrv",
  instagram: "https://www.instagram.com/sh.shwt/",

  formspree: "https://formspree.io/f/[YOUR_FORM_ID]",

  semesters: [
    {
      subjects: [
        "Introduction to Computational Biology", "Chemistry for Computer Science",
        "Calculus and Linear Algebra", "Programming for Problem Solving", "Workshop Practice",
        "French", "NSS"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Statistical and Quantum Physics for Computational Intelligence", "Discrete Mathematics",
        "Data Science and Artificial Intelligence", "Electrical and Electronics Engineering",
        "Engineering Graphics", "Object Oriented Design and Programming",
        "Professional English for Engineers", "Universal Human Values"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Probability and Statistics", "Digital Logic and Circuit Design",
        "Design Thinking and Methodology", "Data Structures and Algorithms",
        "Software Engineering and Project Management", "Advanced Object Oriented Programming",
        "Skill Enhancement Course 1", "Indian Art, Culture and Constitution",
        "Indian Traditional Knowledge"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Graph Theory and Optimization Techniques", "Design and Analysis of Algorithms",
        "Computer Organization and Architecture", "Operating Systems", "Skill Enhancement Course 2",
        "Discipline Skill Elective 1", "Multidisciplinary Skill Course 1", "Behavioural Psychology",
        "Professional Ethics and Values"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Computer Networks", "Machine Learning", "Database Management Systems", "Theory of Computation",
        "Skill Enhancement Course 3", "Discipline Skill Elective 2", "Multidisciplinary Skill Course 2",
        "Environmental Science with AI", "Community Connect"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Compiler Design", "Full Stack Development", "Principles of Security",
        "Skill Enhancement Course 4", "Discipline Skill Elective 3", "Multidisciplinary Skill Course 3",
        "Disaster Mitigation and Management", "Cyber Hygiene"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Discipline Skill Elective 4", "Discipline Skill Elective 5", "Discipline Skill Elective 6",
        "Summer Internship"
      ],
      learned: "", goal: ""
    },
    {
      subjects: [
        "Major Project, or Major Project with Professional Internship"
      ],
      learned: "", goal: ""
    }
  ]
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const root = document.documentElement;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (amount, dt) => 1 - Math.pow(1 - amount, dt * 60);
const isPlaceholder = (text) => /\[.*\]/.test(text);

const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function show(text) {
  const safe = escapeHtml(text)
    .replace(/\w+-\w+/g, '<span style="white-space:nowrap">$&</span>');
  return isPlaceholder(safe) ? `<span class="ph">${safe}</span>` : safe;
}

function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const FLOORS = 8;
const DONE = clamp(Math.round(Number(CONFIG.completedSemesters) || 0), 0, FLOORS);

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
const wide = matchMedia("(min-width: 900px)");
const tallEnough = matchMedia("(min-height: 520px)");
const motion = !calm && !!window.gsap && !!window.ScrollTrigger;

if (motion) {
  root.classList.add("motion");
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
if (mouse && !calm) root.classList.add("mouse");

const frameJobs = [];
const onFrame = (job) => frameJobs.push(job);
let lastTime = 0;
function runFrames(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
  lastTime = now;
  requestAnimationFrame(runFrames);
  for (const job of frameJobs) {
    try { job(dt, now); } catch (error) { console.error("Animation skipped:", error); }
  }
}

const scroll = { y: window.scrollY, speed: 0 };
onFrame((dt) => {
  const y = window.scrollY;
  scroll.speed = lerp(scroll.speed, (y - scroll.y) / dt, ease(0.15, dt));
  if (Math.abs(scroll.speed) < 1) scroll.speed = 0;
  scroll.y = y;
});

const pointer = { x: -9999, y: -9999, on: false, moved: 0 };
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = true; pointer.moved = performance.now();
}, { passive: true });
document.addEventListener("pointerleave", () => { pointer.on = false; });
addEventListener("pointerdown", (e) => {
  pointer.x = e.clientX; pointer.y = e.clientY; pointer.moved = performance.now();
  if (e.pointerType !== "mouse") {
    pointer.on = true;
    clearTimeout(pointer.timer);
    pointer.timer = setTimeout(() => { pointer.on = false; }, 420);
  }
}, { passive: true });

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("is-up");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-up"), 2800);
}

function flashDone(el) {
  el.classList.add("is-on");
  setTimeout(() => el.classList.remove("is-on"), 1800);
}

const TICK = "M5 12.5L10 17.5L19.5 7";
const ICONS = {
  menu: { raw: '<path class="l1" d="M4 12H20"/><path class="l2" d="M4 12H20"/>' },
  close: { a: ["M6 6L18 18", "M18 6L6 18"] },
  plus: { raw: '<path pathLength="1" d="M5 12H19"/><path class="plus-v" pathLength="1" d="M12 5V19"/>' },
  copy: { a: ["M9 9H19V20H9Z", "M15 9V4H5V15H9"], b: [TICK] },
  send: { a: ["M4 12H19", "M13 6L19 12L13 18"], b: ["M3 11L21 3L14 21L10.5 13.5Z", "M21 3L10.5 13.5"] },
  out: { a: ["M7 17L17 7", "M8 7H17V16"] },
  up: { a: ["M12 19V5", "M6 11L12 5L18 11"] },
  left: { a: ["M14.5 6L8.5 12L14.5 18"] },
  right: { a: ["M9.5 6L15.5 12L9.5 18"] }
};
const LOGOS = {
  gmail: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
};
function drawIcons(scope = document) {
  $$("[data-icon]", scope).forEach((el) => {
    const icon = ICONS[el.dataset.icon];
    const group = (name) => (icon[name] ? `<g class="${name}">${icon[name].map((d) => `<path pathLength="1" d="${d}"/>`).join("")}</g>` : "");
    el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon.raw || group("a") + group("b")}</svg>`;
  });
}

const HELLO = {
  "C": `#include <stdio.h>

int main(void) {
    printf("Hello, rain.\\n");
    return 0;
}`,
  "Java": `class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, rain.");
    }
}`,
  "Python": `print("Hello, rain.")`,
  "HTML": `<h1>Hello, rain.</h1>`,
  "CSS": `.window::after {
    content: "Hello, rain.";
}`,
  "JavaScript": `console.log("Hello, rain.");`,
  "C++": `#include <iostream>

int main() {
    std::cout << "Hello, rain.\\n";
}`,
  "Rust": `fn main() {
    println!("Hello, rain.");
}`
};
function helloCode(name) {
  return escapeHtml(HELLO[name] || "Hello, rain.")
    .replace(/&quot;.*?&quot;/g, '<span class="ide__s">$&</span>')
    .replace(/\b(int|void|return|class(?!=)|public|static|fn|print|printf|println!|console|content)(?![\w=])/g, '<span class="ide__k">$1</span>');
}

function fillPage() {
  const { firstName, lastName } = CONFIG;
  const full = `${firstName} ${lastName}`;
  document.title = full;
  $("#heroLine").innerHTML = show(CONFIG.tagline);
  $("#name").innerHTML = `<span>${show(firstName)}</span> <span>${show(lastName)}</span>`;
  $("#heroHint").textContent = `${mouse ? "Click" : "Tap"} for new colours`;

  $("#aboutLines").innerHTML = CONFIG.about.map((line) => `<p>${show(line)}</p>`).join("");

  $("#journeyText").textContent = `Languages I know: ${CONFIG.know.join(", ")}. Currently learning: ${CONFIG.learning.join(", ")}.`;

  const row = (name, i, learning) => `<li class="${learning ? "is-learning" : ""}">
    <button class="lang-row" type="button" aria-expanded="false" aria-controls="hello${i}">
      <span class="label" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <span class="lang-row__name">${show(name)}</span>
      <span class="label">${learning ? "learning" : "know"}</span>
      <i data-icon="plus"></i>
    </button>
    <div class="lang-code" id="hello${i}"><div><canvas aria-hidden="true"></canvas><pre tabindex="-1">${helloCode(name)}</pre></div></div></li>`;
  $("#langs").innerHTML = [...CONFIG.know, ...CONFIG.learning].map((name, i) => row(name, i, i >= CONFIG.know.length)).join("");
  if (mouse) $("#skillsHint").textContent = `${motion ? "Hover over" : "Click"} one and it says hello.`;

  const link = (logo, label, value, href) => {
    const missing = isPlaceholder(value);
    const text = label === "Email" ? show(value) : missing ? `${label} <span class="ph">[add link]</span>` : label;
    const attrs = missing ? `href="#contact" data-missing="${label}"` : `href="${encodeURI(href)}"${label === "Email" ? "" : ' target="_blank" rel="noopener"'}`;
    return `<li><a ${attrs}><svg class="links__logo" viewBox="0 0 24 24" aria-hidden="true"><path d="${LOGOS[logo]}"/></svg><span>${text}</span><i data-icon="out"></i></a></li>`;
  };
  $("#links").innerHTML =
    link("gmail", "Email", CONFIG.email, `mailto:${CONFIG.email}`) +
    link("github", "GitHub", CONFIG.github, CONFIG.github) +
    link("instagram", "Instagram", CONFIG.instagram, CONFIG.instagram);
}

const reactive = [];
const probe = document.createElement("span");
probe.setAttribute("aria-hidden", "true");
probe.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;font:500 200px/1 "Clash Display","Clash Fallback",Arial,sans-serif;letter-spacing:-0.03em;font-variant-ligatures:none;pointer-events:none;contain:layout';

function letterPositions(word) {
  document.body.append(probe);
  probe.textContent = word;
  const start = probe.getBoundingClientRect().left;
  const range = document.createRange();
  const list = [...word].map((_, i) => {
    range.setStart(probe.firstChild, i);
    range.setEnd(probe.firstChild, i + 1);
    return (range.getBoundingClientRect().left - start) / 200;
  });
  list.push(probe.getBoundingClientRect().width / 200);
  probe.remove();
  return list;
}
function fitWord(wordEl) {
  const at = letterPositions(wordEl.dataset.word);
  $$(".letter", wordEl).forEach((letter, i) => { letter.style.width = `${(at[i + 1] - at[i]).toFixed(4)}em`; });
  return at[at.length - 1];
}
function makeWord(text, isKey) {
  const word = document.createElement("span");
  word.className = `word${isKey ? " key" : ""}`;
  word.dataset.word = text;
  for (const char of text) {
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = char;
    word.append(letter);
  }
  fitWord(word);
  return word;
}
function split(el, reacts = true) {
  const plain = el.textContent.trim().replace(/\s+/g, " ");
  const visual = document.createElement("span");
  visual.setAttribute("aria-hidden", "true");
  const walk = (node, isKey) => {
    if (node.nodeType === 3) {
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (part.trim()) visual.append(makeWord(part, isKey));
        else if (part) visual.append(" ");
      });
    } else if (node.tagName === "BR") visual.append(document.createElement("br"));
    else node.childNodes.forEach((child) => walk(child, isKey || node.classList.contains("key")));
  };
  [...el.childNodes].forEach((node) => walk(node, false));
  el.innerHTML = `<span class="sr-only">${show(plain)}</span>`;
  el.append(visual);
  const letters = $$(".letter", visual);
  if (reacts) addReactive(el, letters);
  return letters;
}

let lettersSettled = false;
const inView = new IntersectionObserver((entries) => {
  lettersSettled = false;
  entries.forEach((e) => { const item = reactive.find((r) => r.el === e.target); if (item) item.visible = e.isIntersecting; });
});
function addReactive(el, letters) {
  reactive.push({ el, visible: false, letters: letters.map((node) => ({ node, weight: 500, shown: 500 })) });
  inView.observe(el);
}

function runLetters() {
  if (!motion) return;
  let seenScroll = -1;
  onFrame((dt, now) => {
    const active = now - pointer.moved < 700 || scroll.y !== seenScroll;
    if (!active && lettersSettled) return;
    seenScroll = scroll.y;
    lettersSettled = true;
    const vh = innerHeight;
    for (const item of reactive) {
      if (!item.visible) continue;
      const boxes = item.letters.map((l) => l.node.getBoundingClientRect());
      const radius = Math.max(120, boxes[0].height * 1.5);
      item.letters.forEach((l, i) => {
        const b = boxes[i];
        const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
        let target = 500;
        if (!mouse) {
          const at = cy / vh, wave = Math.sin(i * 0.9) * 0.05;
          target -= 300 * clamp(Math.max((at - 0.68 + wave) / 0.22, (0.08 - at + wave) / 0.1), 0, 1);
        }
        if (pointer.on) {
          const near = 1 - Math.hypot(pointer.x - cx, pointer.y - cy) / radius;
          if (near > 0) target = lerp(target, 200, Math.min(1, near * 1.35));
        }
        l.weight = lerp(l.weight, target, ease(0.16, dt));
        if (Math.abs(l.weight - target) > 4) lettersSettled = false;
        const rounded = Math.round(l.weight / 10) * 10;
        if (rounded !== l.shown) { l.shown = rounded; l.node.style.fontWeight = rounded; }
      });
    }
  });
}

class Rain {
  constructor() { this.drops = []; this.rings = []; this.w = this.h = 0; }
  resize(w, h, count) {
    this.w = w; this.h = h;
    while (this.drops.length < count) this.drops.push({ x: Math.random() * 1.2 - 0.1, y: Math.random(), depth: this.drops.length % 3 });
    this.drops.length = count;
  }
  ripple(x, y) { this.rings.push({ x, y, age: 0 }); if (this.rings.length > 5) this.rings.shift(); }
  bend(x, y) {
    let push = 0;
    if (pointer.on && mouse) {
      const dx = x - pointer.x, dy = y - this.top - pointer.y, d = Math.hypot(dx, dy);
      if (d < 130) push += Math.sign(dx || 1) * (1 - d / 130) ** 2 * 52;
    }
    for (const ring of this.rings) {
      const dx = x - ring.x, d = Math.hypot(dx, y - ring.y), gap = Math.abs(d - ring.age * 260);
      if (gap < 46) push += Math.sign(dx || 1) * (1 - gap / 46) * 24 * (1 - ring.age);
    }
    return x + push;
  }
  draw(ctx, dt, { alpha, speed, wind = -40, top = 0 }) {
    this.top = top;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#A1A1AA";
    ctx.lineWidth = 1;
    for (let depth = 0; depth < 3; depth++) {
      const fall = [430, 680, 980][depth] * speed, length = [9, 16, 26][depth] * Math.min(2.2, 0.6 + speed * 0.4);
      ctx.globalAlpha = alpha * [0.4, 0.7, 1][depth];
      ctx.beginPath();
      for (const drop of this.drops) {
        if (drop.depth !== depth) continue;
        drop.y += (fall * dt) / this.h;
        drop.x += (wind * dt * (depth + 1)) / 2 / this.w;
        if (drop.y > 1.03) { drop.y = -0.05; drop.x = Math.random() * 1.2 - 0.1; }
        const x = drop.x * this.w, y = drop.y * this.h;
        ctx.moveTo(this.bend(x + length * 0.05, y - length), y - length);
        ctx.lineTo(this.bend(x, y), y);
      }
      ctx.stroke();
    }
    this.rings = this.rings.filter((ring) => (ring.age += dt * 0.9) < 1);
    for (const ring of this.rings) {
      ctx.globalAlpha = (1 - ring.age) * 0.4;
      for (const size of [1, 0.6]) {
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, ring.age * 260 * size, ring.age * 120 * size, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
}

const weak = !mouse || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
const quality = { dpr: Math.min(devicePixelRatio || 1, weak ? 1.25 : 1.75), rain: weak ? 0.6 : 1 };

const MOODS = {
  home: [0.42, 1, 1], about: [0.2, 0.8, 0.55], journey: [0.16, 0.7, 0.45], skills: [0.24, 1.1, 0.6],
  semesters: [0.3, 1.2, 0.8], contact: [0.2, 1, 0.4], footer: [0.2, 0.7, 0.4]
};
const background = { covered: false, mood: "home" };

function startBackground() {
  const canvas = $("#bg"), ctx = canvas.getContext("2d");
  const rain = new Rain();
  const now = [...MOODS.home];
  let w, h, layers = [], camX = 0;

  function skylineLayer(seed, fill, edge, minH, maxH, windowEvery) {
    const layer = document.createElement("canvas");
    layer.width = Math.ceil(w * 1.12 * quality.dpr); layer.height = Math.ceil(h * quality.dpr);
    const c = layer.getContext("2d"), rnd = seeded(seed);
    c.scale(quality.dpr, quality.dpr);
    c.strokeStyle = edge;
    for (let x = -20; x < w * 1.12;) {
      const bw = 34 + rnd() * 90, bh = h * (minH + rnd() * (maxH - minH)), y = h - bh;
      c.fillStyle = fill;
      c.fillRect(x, y, bw, bh);
      c.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(bw), bh + 4);
      if (rnd() > 0.65) { c.beginPath(); c.moveTo(x + bw / 2, y); c.lineTo(x + bw / 2, y - 14 - rnd() * 30); c.stroke(); }
      c.fillStyle = edge;
      for (let wy = y + 12; wy < h; wy += 16) for (let wx = x + 8; wx < x + bw - 9; wx += 13) if (rnd() < windowEvery) c.fillRect(wx, wy, 5, 7);
      x += bw + rnd() * 10;
    }
    return layer;
  }
  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    if (layers.length && box.width === w && Math.abs(box.height - h) < 90) return;
    w = box.width; h = box.height;
    canvas.width = Math.round(w * quality.dpr); canvas.height = Math.round(h * quality.dpr);
    ctx.setTransform(quality.dpr, 0, 0, quality.dpr, 0, 0);
    rain.resize(w, h, Math.round(clamp((w * h) / 6500, 60, 240) * quality.rain));
    layers = [
      skylineLayer(7, "#0E0E10", "#19191C", 0.3, 0.62, 0.1),
      skylineLayer(21, "#0C0C0E", "#1D1D21", 0.16, 0.42, 0.16),
      skylineLayer(43, "#0A0A0B", "#222226", 0.05, 0.22, 0.2)
    ];
  }
  function draw(dt) {
    if (!layers.length) return;
    const mood = MOODS[background.mood] || MOODS.home;
    for (let i = 0; i < 3; i++) now[i] = lerp(now[i], mood[i], ease(0.04, dt));
    const progress = scroll.y / Math.max(1, root.scrollHeight - innerHeight);
    camX = lerp(camX, mouse && pointer.on ? pointer.x / w - 0.5 : 0, ease(0.05, dt));
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = now[2];
    layers.forEach((layer, i) => {
      const depth = i + 1;
      ctx.drawImage(layer, -w * 0.06 - camX * depth * 14, h * (0.07 * depth) * (1 - progress * 2), w * 1.12, h);
    });
    ctx.globalAlpha = 1;
    rain.draw(ctx, dt, { alpha: now[0], speed: now[1] * (1 + Math.min(1.6, Math.abs(scroll.speed) / 2600)) });
  }

  resize();
  addEventListener("resize", () => { resize(); if (!motion) draw(0); });
  if (calm) return draw(0);

  addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") rain.ripple(e.clientX, e.clientY); }, { passive: true });

  let slow = 0;
  onFrame((dt) => {
    if (background.covered) return;
    slow = dt > 0.024 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 50 && quality.rain > 0.3) {
      slow = 0; quality.dpr = 1; quality.rain *= 0.6; layers = []; resize();
    }
    draw(dt);
  });
}

function watchSections() {
  const live = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)), { rootMargin: "10%" });
  const mood = new IntersectionObserver((entries) => {
    entries.forEach((e) => { e.target.isMiddle = e.isIntersecting; });
    const here = $$("[data-mood]").filter((s) => s.isMiddle).pop();
    if (here) background.mood = here.dataset.mood;
  }, { rootMargin: "-50% 0px -49%" });
  $$("[data-mood]").forEach((s) => { live.observe(s); mood.observe(s); });
}

const shape = (color, d, when = 0, extra = "") => `<path class="art ${color} ${extra}" style="--d:${when}s" d="${d}"/>`;
const line = (color, d, when = 0, width = 3) => `<path class="art-line ${color}" style="--d:${when}s" stroke-width="${width}" pathLength="1" d="${d}"/>`;
const loop = (kind, color, d, width = 2) => `<path class="art-${kind} ${color}" stroke-width="${width}" d="${d}"/>`;
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const round = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

function artRain(seed, count, x, y, w, h) {
  const rnd = seeded(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const px = x + rnd() * w, py = y + rnd() * h, len = 9 + rnd() * 13;
    for (const up of [0, -h]) d += `M${px.toFixed(1)} ${(py + up).toFixed(1)}l-1.5 ${len.toFixed(1)}`;
  }
  return `<g class="art-rain" style="--h:${h}px">${loop("still", "g", d, 1.3)}</g>`;
}

function artCity(seed, bottom, buildings, color, when) {
  const rnd = seeded(seed);
  let walls = "", off = "", on = "", lamps = "";
  for (const [x, top, w] of buildings) {
    walls += rect(x, top, w, bottom - top);
    const cols = Math.floor((w - 8) / 13), pad = (w - cols * 13 + 6) / 2;
    for (let cy = top + 12; cy < bottom - 14; cy += 17) for (let c = 0; c < cols; c++) {
      const wx = x + pad + c * 13, lit = rnd();
      if (lit < 0.2) { on += rect(wx, cy, 7, 9); if (lit < 0.05) lamps += round(wx + 3.5, cy + 3.5, 1.4); } else if (lit < 0.8) off += rect(wx, cy, 7, 9);
    }
  }
  return shape(color, walls, when) + shape("k", off, when + 0.1, "dim") + shape("r", on, when + 0.25) + (lamps ? shape("a", lamps, when + 0.35) : "");
}

const MENU_ART = {
  home: () =>
    shape("l", round(318, 74, 30)) + shape("k", round(306, 66, 27)) +
    artCity(3, 350, [[-6, 190, 52], [70, 130, 48], [132, 176, 44], [196, 96, 56], [272, 160, 44], [334, 124, 60]], "c", 0.05) +
    artCity(8, 350, [[26, 236, 50], [104, 214, 40], [160, 252, 46], [238, 206, 46], [300, 246, 40], [356, 220, 50]], "l", 0.15) +
    line("p", "M224 96V66M94 130V108", 0.3, 2) + shape("p", round(224, 63, 3) + round(94, 105, 3), 0.5) +
    artRain(4, 60, 0, 0, 400, 350) +
    shape("k", rect(0, 346, 400, 54)) + line("g", "M0 347H400", 0.2, 2) +
    shape("r", "M96 218L124 218L166 347H58Z", 0.5, "glow") +
    line("w", "M70 347V222Q70 204 88 204H104", 0.25, 5) + shape("w", "M94 201H124L130 217H88ZM60 341H80V348H60Z", 0.4) + shape("a", round(109, 219, 5), 0.6) +
    shape("p", "M196 278A46 46 0 0 1 288 278Q276 268 265 278Q253 268 242 278Q231 268 219 278Q207 268 196 278Z", 0.45) + line("w", "M242 230V316", 0.5, 3) +
    shape("w", round(228, 286, 9) + "M214 300Q228 290 242 300L247 334H209Z" + rect(217, 334, 6, 16) + rect(232, 334, 6, 16), 0.5) +
    line("w", "M233 304L243 312", 0.7, 5) +
    line("l", "M58 366H142M80 378H122M196 368H268M214 380H250M310 364H360", 0.5, 3) + line("r", "M92 371H128M222 374H240", 0.7, 3),

  about: () =>
    shape("c", rect(0, 0, 400, 400)) + shape("k", rect(62, 36, 276, 180), 0.05) +
    artCity(12, 216, [[66, 130, 44], [116, 96, 38], [160, 142, 42], [208, 82, 40], [254, 124, 34], [294, 104, 42]], "l", 0.15) +
    artRain(9, 34, 64, 36, 272, 180) + shape("c", rect(0, 0, 400, 36) + rect(0, 216, 400, 184)) +
    line("w", "M62 36H338V216H62ZM200 36V216M62 96H338", 0.1, 5) + shape("w", rect(48, 216, 304, 9), 0.2) +
    shape("r", "M126 218L176 204L236 306H60Z", 0.55, "glow") +
    shape("l", rect(18, 306, 364, 10) + rect(40, 316, 9, 84) + rect(351, 316, 9, 84) + rect(262, 316, 89, 46), 0.15) + line("g", "M262 339H351M300 328H313M300 351H313", 0.4, 2.5) +
    line("w", "M62 304H106M84 304L66 244L122 202", 0.25, 5) + shape("w", round(66, 244, 5) + "M106 212L142 184Q164 188 170 204L118 226Z", 0.4) + shape("a", round(147, 217, 6), 0.65) +
    shape("k", "M154 234Q154 228 160 228H258Q264 228 264 234V300H154Z", 0.3) + shape("g", "M140 299H278L272 307H146Z", 0.35) +
    line("p", "M166 243H190M180 267H200M180 279H222", 0.5, 4) + line("g", "M198 243H232M172 255H214M208 267H244M166 291H184", 0.6, 4) + loop("blink", "w", "M192 286V296", 3) +
    shape("w", "M296 276H326V296Q326 306 316 306H306Q296 306 296 296Z", 0.4) + line("w", "M326 282H332Q338 282 338 289T326 297", 0.5, 4) + loop("steam", "g", "M304 268q-6-9 0-18t0-18M317 268q-6-9 0-18t0-18", 2.5) +
    shape("r", rect(346, 296, 32, 10), 0.45) + shape("w", rect(350, 287, 26, 9), 0.5) + shape("p", rect(348, 278, 28, 9), 0.55),

  journey: () => {
    const block = (x, y, w, color, when) => shape(color, `M${x + 5} ${y}h13l5 7h16l5 -7h${w - 49}q5 0 5 5v32q0 5 -5 5h${-(w - 49)}l-5 7h-16l-5 -7h-13q-5 0 -5 -5v-32q0 -5 5 -5Z`, when);
    return shape("d", round(110, 110, 88), 0, "glow") +
      shape("r", "M30 66Q30 34 72 34T116 48H168Q173 48 173 53V84Q173 89 168 89H74L69 96H53L48 89H35Q30 89 30 84Z", 0.05) +
      block(30, 91, 170, "l", 0.15) + block(30, 135, 132, "r", 0.25) + block(50, 179, 122, "p", 0.35) +
      shape("w", rect(46, 62, 62, 7) + rect(46, 108, 30, 7) + rect(46, 152, 72, 7) + rect(66, 196, 38, 7), 0.4) + shape("k", "M92 101H136Q146 101 146 111T136 121H92Q82 121 82 111T92 101ZM120 190H150Q159 190 159 199.5T150 209H120Q111 209 111 199.5T120 190Z", 0.45) + shape("g", rect(96, 108, 36, 6) + rect(121, 197, 28, 6), 0.55) +
      line("w", "M212 74Q292 66 300 128M288 116L300 130L313 117", 0.5, 4) +
      shape("c", "M160 152Q160 144 168 144H372Q380 144 380 152V364Q380 372 372 372H168Q160 372 160 364Z", 0.3) + line("g", "M160 170H380M168 144H372Q380 144 380 152V364Q380 372 372 372H168Q160 372 160 364V152Q160 144 168 144Z", 0.35, 2) +
      shape("k", rect(161, 171, 218, 178), 0.4) + shape("p", rect(161, 167, 68, 3) + "M356 151L367 157L356 163Z", 0.5) + shape("w", rect(172, 154, 44, 6), 0.5) + shape("c", rect(161, 318, 218, 20), 0.5) +
      line("l", [0, 1, 2, 3, 4, 5, 6].map((n) => `M172 ${186 + n * 23.6}H178`).join(""), 0.5, 4) +
      line("p", "M192 186H226M206 209.6H234M220 256.8H246", 0.6, 5) + line("w", "M234 186H280M242 209.6H286M206 233.2H252M254 256.8H290M234 280.4H272", 0.7, 5) +
      line("a", "M300 209.6H340M298 256.8H326", 0.85, 5) + line("g", "M290 186H296M262 233.2H278M280 280.4H292M206 304H212M192 327.6H198", 0.9, 5) +
      loop("blink", "w", "M206 320V336", 3) + line("g", "M172 361H200M344 361H368", 0.9, 4);
  },

  skills: () => {
    const spots = [[92, 92, -12], [236, 70, 8], [316, 152, -7], [132, 176, 10], [246, 212, -10], [72, 246, 5], [330, 268, 10], [236, 296, -6]];
    const tile = (name, i, learning) => {
      const [spot, y, turn] = spots[i], w = Math.max(58, name.length * 15 + 26), x = clamp(spot, w / 2 + 14, 386 - w / 2), text = document.createElement("i");
      text.textContent = name;
      return `<g class="art-tile" style="--i:${i}"><g transform="translate(${x} ${y}) rotate(${turn})">
        <rect class="art ${learning ? "l" : "d"}" style="--d:${i * 0.06}s" x="${-w / 2}" y="-19" width="${w}" height="50" rx="8"/>
        <rect class="art ${learning ? "k" : i % 3 === 1 ? "w" : "r"}" style="--d:${i * 0.06}s" x="${-w / 2}" y="-25" width="${w}" height="48" rx="8"/>
        ${learning ? `<rect class="art-line g" style="--d:${i * 0.06}s" stroke-width="2" pathLength="1" x="${-w / 2 + 1}" y="-24" width="${w - 2}" height="46" rx="7"/>` : ""}
        <text class="art ${!learning && i % 3 === 1 ? "k" : "w"}" style="--d:${i * 0.06 + 0.1}s" y="7" text-anchor="middle">${text.innerHTML}</text></g></g>`;
    };
    const known = CONFIG.know.slice(0, 6), next = CONFIG.learning.slice(0, 8 - known.length);
    return shape("c", rect(0, 338, 400, 62)) + line("g", "M0 338H400", 0.1, 2) +
      line("l", "M-10 338Q30 40 92 92M92 338Q170 -40 236 70M150 338Q260 60 316 152M20 338Q80 120 132 176M190 338Q220 160 246 212M250 338Q290 210 320 270", 0.2, 2) +
      shape("k", spots.map(([x, y]) => `M${x - 14 - y / 14} 362a${14 + y / 14} 5 0 1 0 ${28 + y / 7} 0a${14 + y / 14} 5 0 1 0 ${-28 - y / 7} 0Z`).join(""), 0.2) +
      known.map((n, i) => tile(n, i, false)).join("") + next.map((n, i) => tile(n, known.length + i, true)).join("");
  },

  semesters: () => {
    let floors = "";
    for (let n = 1; n <= FLOORS; n++) {
      const y = 348 - n * 35, state = floorState(n);
      for (let i = 0; i < 4; i++) {
        const x = 150 + i * 34, lit = state === "done" || (state === "now" && i % 2 === 0), when = 0.15 + n * 0.05;
        floors += lit ? shape("r", rect(x, y + 7, 26, 21), when + i * 0.05) + shape("k", rect(x, y + 22, 26, 6) + (i % 2 ? rect(x + 6, y + 14, 4, 8) + rect(x + 11, y + 12, 4, 10) : "M" + (x + 5) + " " + (y + 22) + "V" + (y + 13) + "H" + (x + 16) + "V" + (y + 22) + "Z"), when + 0.15) + shape("a", round(x + 20.5, y + 12, 1.8), when + 0.3)
          : shape("k", rect(x, y + 7, 26, 21), when);
      }
      floors += line(state === "later" ? "l" : "p", `M116 ${y + 35}H290`, 0.1 + n * 0.05, 2) + `<text class="art-num art ${state === "later" ? "g" : "w"}" style="--d:${0.2 + n * 0.05}s" x="304" y="${y + 23}">0${n}</text>`;
    }
    return artCity(21, 348, [[-8, 210, 54], [56, 256, 48], [330, 236, 34], [366, 176, 44]], "c", 0) + artRain(6, 40, 0, 0, 400, 348) +
      shape("c", rect(116, 68, 174, 280), 0.05) + floors + line("g", "M116 348V68H290V348M144 68V348", 0.1, 2.5) +
      shape("k", rect(117, 69, 26, 279), 0.1) + line("g", "M130 69V" + (348 - (Math.min(DONE + 1, FLOORS) * 35) + 6), 0.4, 1.5) +
      shape("w", rect(120, 348 - Math.min(DONE + 1, FLOORS) * 35 + 6, 20, 25), 0.5) + line("l", `M130 ${348 - Math.min(DONE + 1, FLOORS) * 35 + 7}V${348 - Math.min(DONE + 1, FLOORS) * 35 + 30}`, 0.7, 1.5) +
      line("g", "M168 68V52H238V68M203 52V22M194 34H212", 0.5, 2.5) + shape("p", round(203, 20, 4), 0.7) +
      shape("k", rect(0, 348, 400, 52)) + line("g", "M0 349H400", 0.05, 2) + line("l", "M150 366H270M176 380H244", 0.5, 3) +
      line("w", "M64 348V318M64 326L54 316M64 322L74 310M344 348V322M344 330L335 320M344 326L353 315", 0.4, 3);
  },

  contact: () =>
    shape("d", round(286, 128, 96), 0, "glow") +
    artCity(17, 400, [[-6, 300, 50], [52, 262, 42], [102, 318, 46], [156, 282, 40], [204, 330, 48], [260, 292, 44], [312, 318, 38], [356, 270, 50]], "l", 0.1) + artRain(15, 36, 0, 0, 400, 400) +
    `<path class="art g dash" style="--d:.3s" d="M112 238C40 190 60 96 128 104S196 196 140 196S116 128 226 142"/>` +
    `<g class="art-fly">` + shape("w", "M226 138L364 58L296 206L272 158Z", 0.35) + shape("g", "M364 58L272 158L274 204L292 180Z", 0.45) + shape("l", "M364 58L272 158L274 204Z", 0.5) + line("k", "M364 58L272 158", 0.6, 1.5) + `</g>` +
    shape("w", "M44 236H180V326H44Z", 0.2) + shape("g", "M44 326L98 278H126L180 326Z", 0.3) + shape("r", "M62 196H162V262L112 296L62 262Z", 0.3) + line("w", "M78 214H146M78 228H130M78 242H140", 0.5, 4) +
    shape("w", "M44 236L112 290L180 236V326H44Z", 0.35) + line("k", "M44 326L98 280M180 326L126 280M44 236L112 290L180 236", 0.5, 2) + shape("p", round(112, 291, 9), 0.6) + line("w", "M108 291L111 294.5L117 288", 0.8, 2) +
    line("w", "M196 84h12M202 78v12M330 236h10M335 231v10M36 150h10M41 145v10", 0.7, 2)
};

function goTo(id, focus = true, how = "slide", arrive = () => {}) {
  const target = document.getElementById(id);
  if (!target) return arrive();
  const land = motion && tallEnough.matches ? Number(target.dataset.land || 0) : 0;
  const place = () => (id === "home" ? 0 : target.getBoundingClientRect().top + scrollY + land * $("#semStage").offsetHeight);
  const go = (behavior) => { arrive(); scrollTo({ top: place(), behavior }); if (focus) target.focus({ preventScroll: true }); };
  if (calm || how === "cut") return go("instant");
  const far = Math.abs(place() - scrollY) > innerHeight * 1.2;
  if (!motion || how !== "jump" || !far) return go("smooth");
  jumpTo($(`#menuList [href="#${id}"]`).textContent.trim(), place() > scrollY, () => {
    go("instant");
    ScrollTrigger.update();
    ScrollTrigger.getAll().forEach((t) => { const chase = t.vars.scrub && t.getTween(); if (chase && typeof chase.progress === "function") chase.progress(1); });
  });
}

function navigation() {
  const menu = $("#menu"), btn = $("#menuBtn");
  const behind = [$("#main"), $(".footer")];
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    root.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.inert = !open;
    behind.forEach((el) => { el.inert = open; });
    if (open) $$("#menuList a").forEach((a) => a.classList.toggle("is-here", a.dataset.preview === background.mood));
    if (open) { svg.dataset.now = ""; preview(MENU_ART[background.mood] ? background.mood : "contact"); }
  };
  $$("#menuList a").forEach((a, i) => {
    a.style.setProperty("--i", i);
    a.insertAdjacentHTML("beforeend", '<svg class="menu__strike" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 25C22 17 60 14 97 12C70 19 38 25 14 32C42 26 66 24 88 25"/></svg>');
  });
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); btn.focus(); } });

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    if (a.dataset.missing) return toast(`${a.dataset.missing} is a placeholder. Add it at the top of script.js.`);
    goTo(a.hash.slice(1), true, a.matches(".skip") ? "cut" : a.id === "cue" ? "slide" : "jump", () => setMenu(false));
  });

  const svg = $("#menuPreview");
  const preview = (name) => {
    if (!name || svg.dataset.now === name) return;
    svg.dataset.now = name;
    svg.innerHTML = `<defs><clipPath id="artClip"><rect width="400" height="400" rx="10"/></clipPath></defs><g clip-path="url(#artClip)"><rect class="k" width="400" height="400"/>${MENU_ART[name]()}</g>`;
  };
  $("#menuList").addEventListener("pointerover", (e) => { const a = e.target.closest("a"); if (a) preview(a.dataset.preview); });
  $("#menuList").addEventListener("focusin", (e) => preview(e.target.dataset.preview));

  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY, now = $(`main [data-mood="${background.mood}"]`);
    const stage = ["home", "about", "journey", "semesters"].includes(background.mood) && now.getBoundingClientRect().bottom >= innerHeight - 2;
    if (stage || y < lastY - 4) root.classList.remove("nav-away");
    else if (y > lastY + 4) root.classList.add("nav-away");
    lastY = y;
  }, { passive: true });

  const bar = $("#progress");
  const setBar = () => { bar.style.transform = `scaleX(${clamp(scrollY / Math.max(1, root.scrollHeight - innerHeight), 0, 1)})`; };
  addEventListener("scroll", setBar, { passive: true });
  addEventListener("resize", setBar);
  setBar();
}

function microInteractions() {
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(".btn, .icon-btn, .menu-btn");
    if (!el || calm) return;
    const box = el.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${e.clientX - box.left}px`;
    ripple.style.top = `${e.clientY - box.top}px`;
    el.append(ripple);
    setTimeout(() => ripple.remove(), 650);
  });

  const logo = $("#logo");
  const redraw = () => { logo.classList.remove("redraw"); void logo.offsetWidth; logo.classList.add("redraw"); };
  logo.addEventListener("pointerenter", redraw);
  logo.addEventListener("focus", redraw);

  if (!mouse || calm) return;

  const cursor = $("#cursor");
  let x = 0, y = 0;
  const setState = (t) => {
    if (!t || !t.closest) return;
    cursor.dataset.state =
      t.closest(".panel__grab") ? "drag" :
      t.closest("input, textarea") ? "text" :
      t.closest('a, button, [role="button"], .morph__row') ? "link" :
      t.closest(".contact") && !t.closest(".card") ? "glass" : "";
    cursor.classList.toggle("is-dark", (!!t.closest(".skills") && !t.closest(".langs")) || (!!t.closest(".hero") && root.classList.contains("on-paper")));
  };
  addEventListener("pointermove", (e) => {
    if (!cursor.classList.contains("is-seen")) { x = e.clientX; y = e.clientY; cursor.classList.add("is-seen"); }
    setState(e.target);
  }, { passive: true });
  addEventListener("scroll", () => setState(document.elementFromPoint(pointer.x, pointer.y)), { passive: true });
  addEventListener("pointerdown", () => cursor.classList.add("is-down"));
  addEventListener("pointerup", () => cursor.classList.remove("is-down"));
  document.addEventListener("pointerleave", () => cursor.classList.remove("is-seen"));
  onFrame((dt) => {
    x = lerp(x, pointer.x, ease(0.38, dt)); y = lerp(y, pointer.y, ease(0.38, dt));
    cursor.style.transform = `translate(${x}px, ${y}px)`;
  });

  if (!motion) return;
  $$(".btn, .menu-btn, .icon-btn").forEach((el) => {
    const mx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }), my = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect();
      mx((e.clientX - b.left - b.width / 2) * 0.28); my((e.clientY - b.top - b.height / 2) * 0.35);
    });
    el.addEventListener("pointerleave", () => { mx(0); my(0); });
  });
}

function refitText() {
  $$(".word[data-word]").forEach(fitWord);
  const widest = Math.max(...[CONFIG.firstName, CONFIG.lastName].map((n) => letterPositions(n).pop()));
  $("#name").style.setProperty("--name-w", (widest + 0.02).toFixed(3));
  $("#footMark").style.setProperty("--mark-w", (letterPositions(CONFIG.lastName).pop() + 0.02).toFixed(3));
}

function intro() {
  const loader = $("#loader"), logo = $("#logo");
  if (!motion) { loader.classList.add("is-done"); return; }

  const pos = { load: 0 };
  let centre;
  const measure = () => {
    const w = logo.offsetWidth, h = logo.offsetHeight, big = Math.min((innerHeight * 0.62) / h, (innerWidth * 0.78) / w);
    centre = { x: innerWidth / 2 - (w * big) / 2 - logo.offsetLeft, y: innerHeight / 2 - (h * big) / 2 - logo.offsetTop, s: big };
  };
  const place = () => {
    logo.style.transform = `translate(${lerp(centre.x, 0, pos.load)}px, ${lerp(centre.y, 0, pos.load)}px) scale(${lerp(centre.s, 1, pos.load)})`;
    logo.style.setProperty("--pen", lerp(12, 19, pos.load).toFixed(1));
  };
  measure(); place();
  addEventListener("resize", () => { measure(); place(); });

  gsap.set(["#heroLine", "#heroHint", "#cue"], { autoAlpha: 0 });

  const enter = () => {
    gsap.timeline()
      .add(() => breakApart(loader))
      .to(pos, { load: 1, duration: 0.8, ease: "power3.inOut", onUpdate: place })
      .to(heroHeat, { warm: 1, duration: 1.9, ease: "power2.inOut" }, 0.3)
      .to(["#heroLine", "#heroHint"], { autoAlpha: 1, duration: 0.6 }, 1.15)
      .to("#cue", { autoAlpha: 1, duration: 0.6 }, 1.3);
  };
  setTimeout(enter, clamp(1300 - performance.now(), 0, 1300));
}

function breakApart(loader) {
  const canvas = $("canvas", loader), ctx = canvas.getContext("2d");
  const size = clamp(innerWidth / 34, 24, 52), cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size);
  canvas.width = cols; canvas.height = rows;
  ctx.fillStyle = "#A3194A";
  ctx.fillRect(0, 0, cols, rows);
  loader.classList.add("is-breaking");
  const squares = Array.from({ length: cols * rows }, (_, i) => ({ x: i % cols, y: Math.floor(i / cols) }));
  squares.forEach((q) => { q.at = (1 - q.y / rows) * 0.6 + Math.random() * 0.4; });
  const time = { now: 0 };
  gsap.to(time, {
    now: 1, duration: 0.95, ease: "power1.inOut",
    onUpdate: () => squares.forEach((q) => { if (!q.gone && q.at <= time.now) { q.gone = true; ctx.clearRect(q.x, q.y, 1, 1); } }),
    onComplete: () => loader.classList.add("is-done")
  });
}

const heroHeat = { warm: motion ? 0 : 1 };

function hero() {
  const section = $("#home"), stage = $("#heroStage"), canvas = $("#heroHeat"), foot = $(".hero__foot");
  if (!heat.start()) return;
  section.classList.add("is-hot");
  const names = [CONFIG.firstName, CONFIG.lastName];
  const CELL = 17, COLS = 64, ROWS = 40;
  let w = 0, h = 0, shape, most = weak ? 1000 : 2200, tone = 0, focus = [0.5, 0.5];

  function build() {
    w = canvas.clientWidth; h = canvas.clientHeight;
    const k = Math.min(1, (weak ? 720 : 1080) / Math.max(w, h)), W = Math.round(w * k), H = Math.round(h * k);
    const edge = parseFloat(getComputedStyle(foot).paddingLeft), top = w < 600 ? 76 : 84, bottom = h - foot.offsetHeight - 22;
    const upright = w / h < 0.85, length = upright ? bottom - top : w - edge * 2, depth = upright ? w - edge * 2 : bottom - top;
    const spots = names.map(letterPositions), pen = document.createElement("canvas").getContext("2d");
    pen.font = '500 200px "Clash Display", "Clash Fallback", Arial, sans-serif';
    const tall = pen.measureText("h").actualBoundingBoxAscent / 200;
    let sizes = spots.map((at) => length / at[at.length - 1]);
    const need = sizes.reduce((a, b) => a + b, 0) * tall * 1.14;
    if (need > depth) sizes = sizes.map((px) => px * depth / need);
    const [one, two] = sizes.map((px) => px * tall), spare = depth - one - two, gap = Math.min(spare * (upright ? 0.5 : 0.36), one * (upright ? 0.8 : 0.5));
    const start = (spare - gap) / 2;
    focus = upright ? [(edge + start + two + gap + one * 0.4) / w, (top + length * 0.5) / h] : [0.5, (top + start + one * 0.62) / h];
    if (shape) { heat.gl.deleteTexture(shape.texture); heat.shapes.delete("name"); }
    const stem = Math.min(...sizes) * k / 215;
    shape = heat.shape("name", W, H, Math.min(one, two) * k * 1.15, (x) => {
      x.scale(k, k);
      names.forEach((name, n) => {
        x.save();
        if (upright) { x.translate(edge + start + (n ? 0 : two + gap), top); x.rotate(Math.PI / 2); }
        else x.translate(edge, top + start + one + (n ? gap + two : 0));
        x.font = `500 ${sizes[n]}px "Clash Display", "Clash Fallback", Arial, sans-serif`;
        [...name].forEach((char, i) => x.fillText(char, spots[n][i] * sizes[n], 0));
        x.restore();
      });
    }, { keep: true, soft: stem < 0.6 ? 3 : 5, bump: clamp(2.6 * stem, 1.4, 3.4), lines: stem < 0.6 ? 18 : 34 });
  }

  const code = Object.values(HELLO).join(" ").replace(/\s+/g, ""), glyphs = heat.texture(2);
  function writeCode() {
    const c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = 32 * 20; c.height = Math.ceil(code.length / 32) * 32;
    x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#fff"; x.font = '400 28px "JetBrains Mono", Consolas, monospace'; x.textAlign = "center"; x.textBaseline = "middle";
    [...code].forEach((s, i) => x.fillText(s, (i % 32 + 0.5) * 20, (Math.floor(i / 32) + 0.5) * 32));
    const gl = heat.gl;
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, glyphs);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c);
  }

  const warmth = new Float32Array(COLS * ROWS), bytes = new Uint8Array(COLS * ROWS), warmMap = heat.texture(1);
  const touch = (x, y, radius, amount) => {
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const d = Math.hypot((i + 0.5) / COLS * w - x, (j + 0.5) / ROWS * h - y) / radius;
      if (d < 1) warmth[j * COLS + i] = Math.min(1, warmth[j * COLS + i] + (1 - d * d) * amount);
    }
  };
  const sendWarmth = () => {
    const gl = heat.gl;
    for (let i = 0; i < warmth.length; i++) bytes[i] = warmth[i] * 255;
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, warmMap);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, COLS, ROWS, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
  };

  const setTone = (i) => { tone = i % HEAT.length; stage.style.setProperty("--ink", HEAT[tone].ink); };
  const still = () => heat.draw(canvas, shape, { now: HEAT[tone].rgb, most });
  const fresh = () => { build(); writeCode(); sendWarmth(); if (!motion) { still(); root.classList.toggle("on-paper", !!HEAT[tone].paper && scrollY < h - 36); } };
  setTone(0);
  fresh();
  document.fonts?.load('28px "JetBrains Mono"').then(writeCode).catch(() => {});
  if (!document.fonts?.check('500 40px "Clash Display"')) document.fonts?.load('500 40px "Clash Display"').then(fresh).catch(() => {});
  let timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (canvas.clientWidth !== w || Math.abs(canvas.clientHeight - h) > 90) fresh(); }, 120);
  });

  const wave = { x: 0, y: 0, r: 0 };
  section.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    if (!motion) { setTone(tone + 1); fresh(); return; }
    if (wave.r || heroHeat.warm < 0.9 || scroll.y > h * 0.3) return;
    wave.x = e.clientX; wave.y = e.clientY - stage.getBoundingClientRect().top; wave.r = 1;
  });
  if (!motion) {
    addEventListener("scroll", () => root.classList.toggle("on-paper", !!HEAT[tone].paper && scrollY < h - 36), { passive: true });
    return;
  }

  const black = HEAT[1].rgb[0], mix = (a, b, t) => a.map((stop, i) => stop.map((v, j) => lerp(v, b[i][j], t)));
  const soft = (from, to, v) => { const t = clamp((v - from) / (to - from), 0, 1); return t * t * (3 - 2 * t); };
  let angle = -2.4, slow = 0, lastX = 0, lastY = 0, before = 0;
  onFrame((dt, now) => {
    const travel = section.offsetHeight - h, progress = travel > 0 ? clamp(scroll.y / travel, 0, 1) : 0;
    background.hero = scroll.y <= travel;
    const over = tallEnough.matches;
    section.classList.toggle("is-clear", over && progress > 0.25);
    section.classList.toggle("is-through", over && progress > 0.6);
    section.classList.toggle("is-past", over && progress >= 1);
    if (over && scroll.y <= travel && ["home", "about"].includes(background.mood)) background.mood = progress < 0.6 ? "home" : "about";
    if (scroll.y > travel + h) { root.classList.remove("on-paper"); return; }
    if (over && progress >= 1) { root.classList.remove("on-paper"); return; }

    const rest = Math.exp(-dt * 1.15);
    for (let i = 0; i < warmth.length; i++) warmth[i] *= rest;
    const box = stage.getBoundingClientRect(), radius = clamp(w * 0.1, 70, 170), px = pointer.x, py = pointer.y - box.top;
    if (heroHeat.warm > 0.8 && progress < 0.5) {
      const moved = Math.hypot(px - lastX, py - lastY);
      if (pointer.on && moved > 1) touch(px, py, radius, dt * clamp(moved * 0.8, 3, 11));
      else if (now - pointer.moved > 2200) touch(w * (0.5 + 0.4 * Math.sin(now / 2900)), h * (0.42 + 0.27 * Math.sin(now / 1900 + 1)), radius * 0.95, dt * 3.4);
    }
    lastX = px; lastY = py;
    sendWarmth();

    if (wave.r) {
      wave.r += dt * (Math.hypot(w, h) * 0.55 + wave.r * 1.5);
      if (wave.r > Math.hypot(w, h) + 120) { wave.r = 0; setTone(tone + 1); }
      else if (wave.r > Math.hypot(w, h) * 0.45) stage.style.setProperty("--ink", HEAT[(tone + 1) % HEAT.length].ink);
    }

    const cool = soft(0.08, 0.5, progress), dark = soft(0.58, 0.98, progress);
    const cooled = (rgb) => mix(mix(rgb, HEAT[1].rgb, cool), [black, black, black, black, black], dark);
    foot.style.opacity = 1 - soft(0.02, 0.2, progress);
    foot.style.visibility = progress > 0.2 ? "hidden" : "";
    const front = HEAT[wave.r > w * 0.6 ? (tone + 1) % HEAT.length : tone];
    root.classList.toggle("on-paper", !!front.paper && heroHeat.warm > 0.3 && cool < 0.45 && box.bottom > 36);

    const aim = lightAngle(canvas, now);
    angle += Math.atan2(Math.sin(aim - angle), Math.cos(aim - angle)) * ease(0.06, dt);
    heat.draw(canvas, shape, {
      now: cooled(HEAT[tone].rgb), next: cooled(HEAT[(tone + 1) % HEAT.length].rgb), angle, time: (now / 1000) % 600, most,
      zoom: 1 + Math.pow(progress, 1.7) * 6, focus, warm: heroHeat.warm, wave: [wave.x, wave.y, wave.r], cell: w < 600 ? 13 : CELL, count: code.length
    });

    const took = now - before;
    before = now;
    slow = took > 24 && took < 200 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 50 && most > 700) { slow = 0; most *= 0.7; }
  });
}

const between01 = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
const easeOut = (t) => 1 - (1 - t) ** 3;

let jumping = false;
function jumpTo(name, down, arrive) {
  if (jumping) return;
  jumping = true;
  const cover = $("#jump"), canvas = $(".jump__squares", cover), word = $(".jump__word", cover), ctx = canvas.getContext("2d");
  const size = clamp(innerWidth / 26, 28, 64), cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size);
  canvas.width = cols; canvas.height = rows;
  ctx.fillStyle = "#A3194A";
  const squares = Array.from({ length: cols * rows }, (_, i) => {
    const x = i % cols, y = Math.floor(i / cols);
    return { x, y, at: (down ? 1 - (y + 1) / rows : y / rows) * 0.62 + Math.random() * 0.38 };
  }).sort((a, b) => a.at - b.at);
  const sweep = (paint) => {
    let next = 0;
    return function () { const now = this.targets()[0].now; while (next < squares.length && squares[next].at <= now) { const q = squares[next++]; ctx[paint](q.x, q.y, 1, 1); } };
  };
  word.width = word.width;
  root.classList.add("is-jumping");
  const heating = { warm: 0, gone: 0 }, began = performance.now();
  const drawWord = () => heat.tile(word, name, HEAT[3], { angle: -2.4 + (performance.now() - began) / 700, time: (performance.now() - began) / 400, warm: heating.warm, zoom: 1 + heating.gone * 0.12 });
  let finished = false, arrived = false;
  const land = () => { if (arrived) return; arrived = true; arrive(); };
  const finish = () => {
    if (finished) return;
    finished = true; jumping = false;
    clearTimeout(rescue);
    root.classList.remove("is-jumping");
    word.style.opacity = "";
  };
  const rescue = setTimeout(() => { tl.kill(); land(); finish(); }, 6000);
  const tl = gsap.timeline({ onComplete: finish })
    .to({ now: 0 }, { now: 1, duration: 0.5, ease: "power1.in", onUpdate: sweep("fillRect") })
    .add(land)
    .fromTo(word, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.5)
    .to(heating, { warm: 1, duration: 0.5, ease: "power2.out", onUpdate: drawWord }, 0.5)
    .to(heating, { gone: 1, duration: 0.35, ease: "power2.in", onUpdate: drawWord }, 1)
    .to(word, { opacity: 0, duration: 0.2 }, 1.12)
    .to({ now: 0 }, { now: 1, duration: 0.55, ease: "power1.out", onUpdate: sweep("clearRect") }, 1.15);
}

function handOvers() {
  if (!motion) return;
  const next = $("#journey"), wall = $("#wall"), bricks = $$("i", wall);
  const journeyStage = $(".journey__stage"), tower = $("#semStage"), contact = $("#contact"), skillsBox = $("#skills");
  const climbed = (el) => clamp(1 - el.getBoundingClientRect().top / innerHeight, 0, 1);
  const last = {};
  const changed = (name, value) => { const v = Math.round(value * 1000); if (last[name] === v) return false; last[name] = v; return true; };
  let k = -1;
  onFrame((dt) => {
    const on = tallEnough.matches;
    const goal = on ? climbed(next) : 0;
    k = k < 0 || Math.abs(goal - k) > 0.9 ? goal : lerp(k, goal, ease(0.2, dt));
    if (Math.abs(goal - k) < 0.0005) k = goal;
    if (changed("wall", k)) {
      wall.style.visibility = k > 0.001 && k < 0.999 ? "visible" : "hidden";
      bricks.forEach((el, i) => {
        const side = i % 2 ? 1 : -1, wait = (bricks.length - 1 - i) * 0.05;
        const x = side * (1 - easeOut(between01(k, wait, 0.3 + wait))) * 108 - side * between01(k, 0.53 + wait, 0.84 + wait) ** 2 * 108;
        el.style.transform = `translateX(${x.toFixed(2)}%)`;
      });
    }
    const white = on ? climbed(skillsBox) : 0;
    if (changed("white", white)) {
      journeyStage.style.transform = white ? `scale(${(1 - white * 0.1).toFixed(4)})` : "";
      journeyStage.style.opacity = white ? 1 - white * 0.8 : "";
    }
    const open = on ? climbed(contact) : 1;
    if (changed("open", open)) {
      const moving = open > 0 && open < 1, side = (1 - easeOut(open)) * (wide.matches ? 26 : 14);
      contact.style.clipPath = moving ? `inset(0 ${side.toFixed(2)}% 0 ${side.toFixed(2)}%)` : "";
      tower.style.transform = moving ? `translateY(${(open * 14).toFixed(2)}%)` : "";
      tower.style.opacity = moving ? 1 - open * 0.75 : "";
    }
  });
}

function skylineEdge() {
  const canvas = $("#skyline"), ctx = canvas.getContext("2d");
  let w, h, towers, shown = -1;
  const resize = () => {
    w = canvas.offsetWidth; h = canvas.offsetHeight; shown = -1;
    canvas.width = w * quality.dpr; canvas.height = h * quality.dpr;
    const rnd = seeded(58), unit = clamp(w / 26, 26, 70);
    towers = [];
    for (let x = 0; x < w;) {
      const wide = Math.round(unit * (0.6 + rnd() * 0.9));
      towers.push({ x, w: wide, tall: 0.45 + rnd() * 0.55, wait: rnd() * 0.35, mast: rnd() > 0.72, lights: Array.from({ length: 90 }, () => rnd()) });
      x += wide;
    }
  };
  const draw = (amount) => {
    const step = Math.round(amount * 200);
    if (step === shown) return;
    shown = step;
    ctx.setTransform(quality.dpr, 0, 0, quality.dpr, 0, 0);
    ctx.fillStyle = "#F4F4F5"; ctx.fillRect(0, 0, w, h);
    const night = between01(amount, 0.42, 0.85);
    for (const t of towers) {
      const grown = easeOut(between01(amount, t.wait * 0.5, 0.45 + t.wait * 0.5));
      const top = h - h * lerp(0.05 + 0.87 * t.tall * grown, 1.01, night ** 2);
      ctx.clearRect(t.x, top, t.w + 0.5, h - top + 1);
      if (t.mast) ctx.clearRect(t.x + t.w / 2 - 1, top - h * 0.1 * grown, 2, h * 0.1 * grown);
      if (night >= 1) continue;
      ctx.globalAlpha = 1 - night;
      let i = 0;
      for (let y = top + 12; y < h - 8 && i < 90; y += 18) for (let x = t.x + 8; x < t.x + t.w - 10 && i < 90; x += 14) {
        const light = t.lights[i++];
        if (light > 0.72) { ctx.fillStyle = light > 0.93 ? "#A3194A" : "#2E2E33"; ctx.fillRect(x, y, 6, 9); }
      }
      ctx.globalAlpha = 1;
    }
  };
  const update = () => {
    const top = canvas.getBoundingClientRect().top;
    if (top < innerHeight && top > -h) draw(motion ? clamp((1 - top / innerHeight) * 1.25, 0, 1) : 0.68);
  };
  resize(); update();
  addEventListener("resize", () => { resize(); update(); });
  if (motion) onFrame(update); else addEventListener("scroll", update, { passive: true });
}

function waterEdge() {
  const canvas = $("#water"), ctx = canvas.getContext("2d");
  let w, h, lastY = scrollY, rough = 0;
  const resize = () => { w = canvas.offsetWidth; h = canvas.offsetHeight; canvas.width = w * quality.dpr; canvas.height = h * quality.dpr; };
  const draw = (level, now) => {
    ctx.setTransform(quality.dpr, 0, 0, quality.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const long = clamp(w * 0.55, 260, 900), high = h * (0.05 + rough * 0.1);
    [["#4A0D24", -0.13, 1.15, -0.5], ["#A3194A", 0, 1, 0.8]].forEach(([colour, lift, stretch, speed]) => {
      const base = h * (1 - level + lift);
      ctx.fillStyle = colour;
      ctx.beginPath(); ctx.moveTo(0, h + 1);
      for (let x = 0; x <= w + 12; x += 12) {
        const a = x / (long * stretch) * Math.PI * 2;
        ctx.lineTo(x, base + Math.sin(a + now * speed) * high + Math.sin(a * 2.3 - now * speed * 1.4) * high * 0.45);
      }
      ctx.lineTo(w + 12, h + 1); ctx.fill();
    });
  };
  const update = (dt, now) => {
    const top = canvas.getBoundingClientRect().top, moved = Math.abs(scrollY - lastY);
    lastY = scrollY;
    rough = lerp(rough, clamp(moved / 40, 0, 1), ease(moved ? 0.12 : 0.03, dt));
    if (top < innerHeight && top > -h) draw(clamp(0.2 + (1 - top / innerHeight) * 0.75, 0.2, 0.72), now / 1000);
  };
  resize(); draw(0.6, 0);
  addEventListener("resize", () => { resize(); draw(0.6, 0); });
  if (motion) onFrame(update);
}

function pixelEdges() {
  const edges = $$("[data-edge]").map((canvas, n) => {
    const edge = { canvas, ctx: canvas.getContext("2d"), n, shown: -1 };
    edge.resize = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight, size = clamp(w / 95, 7, 16), rnd = seeded(311 + n * 97);
      edge.h = h;
      edge.cols = canvas.width = Math.round(w / size); edge.rows = canvas.height = Math.round(h / size);
      let level = 0.5;
      edge.heights = Array.from({ length: edge.cols }, () => { level = clamp(level + (rnd() - 0.5) * 0.34, 0.12, 0.8); return rnd() > 0.9 ? Math.min(1, level + 0.3) : level; });
      edge.noise = Array.from({ length: edge.cols * edge.rows }, rnd);
      edge.shown = -1;
    };
    edge.draw = (amount) => {
      const step = Math.round(amount * 90);
      if (step === edge.shown) return;
      edge.shown = step;
      const { ctx, cols, rows } = edge;
      ctx.clearRect(0, 0, cols, rows);
      ctx.fillStyle = canvas.dataset.edge;
      for (let x = 0; x < cols; x++) {
        const top = edge.heights[x] * amount;
        for (let y = 0; y < rows; y++) {
          const up = (y + 0.5) / rows, k = up / top;
          if (k < 0.5 || (k < 1.25 && edge.noise[x * rows + y] > (k - 0.5) / 0.75)) ctx.fillRect(x, rows - 1 - y, 1, 1);
        }
      }
    };
    edge.resize();
    return edge;
  });
  const update = () => edges.forEach((edge) => {
    const top = edge.canvas.getBoundingClientRect().top;
    if (top > innerHeight || top < -edge.h) return;
    edge.draw(motion ? clamp(0.3 + (1 - top / innerHeight) * 1.1, 0.3, 1) : 0.8);
  });
  addEventListener("resize", () => { edges.forEach((e) => e.resize()); update(); });
  if (motion) onFrame(update); else { addEventListener("scroll", update, { passive: true }); update(); }

  const light = $("#skills");
  const check = () => { const b = light.getBoundingClientRect(); root.classList.toggle("on-light", b.top < 36 && b.bottom > 36); };
  addEventListener("scroll", check, { passive: true });
  check();
}

function headings() {
  $$("[data-split]").forEach((el) => {
    const letters = split(el);
    if (!motion) return;
    const from = {
      rise: { yPercent: 115, stagger: 0.03 },
      drop: { yPercent: -115, stagger: { each: 0.03, from: "end" } },
      wipe: { xPercent: -60, opacity: 0, stagger: 0.02 }
    }[el.dataset.reveal];
    gsap.from(letters, { ...from, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none reverse" } });
    gsap.fromTo($$(".word", el), { x: (i) => 14 + i * 10 }, { x: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } });
  });
}

const INK = { k: "#0A0A0B", c: "#161618", l: "#2E2E33", g: "#A1A1AA", w: "#F4F4F5", d: "#4A0D24", r: "#A3194A", p: "#E0386F", a: "#F2A33A" };
const PANE = { x: 420, y: 90, w: 760, h: 430 };
const SCREEN = { x: 662, y: 594, w: 276, h: 156 };

function drawRoom() {
  const { k, c, l, g, w, d, r, p, a } = INK;
  const fill = (color, path, more = "") => `<path fill="${color}" d="${path}" ${more}/>`;
  const line = (color, path, width = 3, more = "") => `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${path}" ${more}/>`;

  const books = (x, y, list) => list.map(([bw, bh, color, tilt]) => {
    const book = `<rect x="${x}" y="${y - bh}" width="${bw}" height="${bh}" fill="${color}" ${tilt ? `transform="rotate(${tilt} ${x} ${y})"` : ""}/>`;
    x += bw + (tilt ? 10 : 2);
    return book;
  }).join("");
  let bulbs = "";
  for (let i = 0; i <= 26; i++) { const t = (i % 13) / 13, x = (Math.floor(i / 13) + t) * 800; bulbs += `<circle class="fairy" style="--t:${(i * 0.37) % 3}s" cx="${x.toFixed(0)}" cy="${(30 + 4 * 42 * t * (1 - t) + 7).toFixed(0)}" r="4.5" fill="${a}"/>`; }

  const code = [[0, p, 44], [50, w, 60], [16, g, 40], [62, p, 70], [32, w, 52], [90, a, 58], [32, p, 30], [68, w, 74], [16, g, 22], [0, g, 12]];
  let row = 0, screen = "";
  code.forEach(([x, color, len], i) => { if (i && x <= code[i - 1][0]) row++; screen += line(color, `M${SCREEN.x + 26 + x} ${SCREEN.y + 22 + row * 17}h${len}`, 5); });

  return `${fill(d, `M-3000 -3000H4600V960H-3000Z${rect(PANE.x, PANE.y, PANE.w, PANE.h)}`, 'fill-rule="evenodd"')}
  <rect x="-3000" y="956" width="7600" height="4000" fill="${k}"/>
  ${line(r, "M-3000 944H4600", 3)}

  ${line(k, `M${PANE.x} ${PANE.y}h${PANE.w}v${PANE.h}h${-PANE.w}Z`, 14)}${line(k, "M800 90V520M420 236H1180", 8)}
  ${fill(k, rect(388, 520, 824, 18))}
  ${line(k, "M330 66H1270", 6)}${fill(k, round(328, 66, 8) + round(1272, 66, 8))}
  ${fill(r, "M340 66H424Q418 300 392 566H340Q350 300 340 66Z")}${line(d, "M362 70Q368 320 356 562M390 70Q392 320 374 562", 3)}
  ${fill(r, "M1260 66H1176Q1182 300 1208 566H1260Q1250 300 1260 66Z")}${line(d, "M1238 70Q1232 320 1244 562M1210 70Q1208 320 1226 562", 3)}
  ${line(k, "M0 30Q400 114 800 30T1600 30M-800 30Q-400 114 0 30M1600 30Q2000 114 2400 30", 2.5)}${bulbs}

  ${fill(k, rect(70, 300, 230, 12) + rect(70, 470, 230, 12) + "M96 312h6v18h-6ZM268 312h6v18h-6ZM96 482h6v18h-6ZM268 482h6v18h-6Z")}
  ${books(84, 300, [[22, 84, k], [16, 72, r], [26, 92, k], [14, 66, p], [20, 80, k], [18, 74, w, 12]])}
  ${fill(w, "M226 300v-22h34v22Z")}${line(k, "M243 278v-26M243 262q-14 -2 -16 -16q14 0 16 12M243 256q14 -4 14 -20q-14 2 -14 16", 5)}
  ${fill(k, "M92 470v-46h64v46ZM112 424v-12h24v12Z")}${line(r, "M104 440h40M104 452h28", 4)}${fill(a, round(146, 458, 2.5))}
  ${books(176, 470, [[18, 70, r], [24, 86, k], [16, 62, w], [20, 78, k], [14, 68, p, 10]])}
  <g id="roomClock">
    <circle cx="1400" cy="190" r="66" fill="${k}"/><circle cx="1400" cy="190" r="56" fill="none" stroke="${r}" stroke-width="3"/>
    ${line(g, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const s = Math.sin(i * Math.PI / 6), o = Math.cos(i * Math.PI / 6), n = i % 3 ? 45 : 40; return `M${(1400 + s * 50).toFixed(1)} ${(190 - o * 50).toFixed(1)}L${(1400 + s * n).toFixed(1)} ${(190 - o * n).toFixed(1)}`; }).join(""), 3)}
    <path id="handHour" d="M1400 190V162" stroke="${w}" stroke-width="6" stroke-linecap="round"/><path id="handMinute" d="M1400 190V148" stroke="${w}" stroke-width="4" stroke-linecap="round"/><path id="handSecond" d="M1400 200V144" stroke="${p}" stroke-width="2" stroke-linecap="round"/>
    ${fill(p, round(1400, 190, 4))}
  </g>
  ${fill(k, rect(1310, 310, 180, 236))}${fill(w, rect(1322, 322, 156, 212))}
  ${fill(r, round(1400, 420, 58))}${line(k, "M251.3 640.0C334.6 584.0 465.7 452.0 478.7 352.0C484.7 306.0 459.6 284.0 419.6 284.0C369.6 284.0 331.2 318.0 324.7 368.0C310.4 478.0 489.6 484.0 476.1 588.0C469.3 640.0 427.7 668.0 377.7 668.0C289.7 668.0 246.1 572.0 263.3 440.0C282.8 290.0 364.4 124.0 414.4 124.0C434.4 124.0 435.0 150.0 429.8 190.0L363.5 700.0C355.2 764.0 330.5 800.0 285.7 806.0", 26, 'transform="translate(1325 335) scale(0.205)"')}

  <rect class="scene__dim" x="-3000" y="-3000" width="7600" height="7600" fill="${k}" opacity="0"/>

  <g class="cat" id="cat" role="button" tabindex="0" aria-label="Cat">
    <rect class="cat__hit" x="1020" y="400" width="140" height="190" rx="12" fill="transparent"/>
    ${line(k, "M1126 512q24 6 20 34t10 34", 10, 'class="cat__tail"')}
    ${fill(k, "M1054 522q-8 -46 20 -62l-6 -34l18 14q12 -4 24 0l18 -14l-4 36q22 22 14 60Z")}
    <g class="cat__eyes">${fill(a, round(1085, 452, 3) + round(1108, 452, 3))}</g>
    <text class="cat__say" x="1000" y="418" fill="${w}" opacity="0" font-size="20">meow</text>
  </g>

  <g data-depth="-8">
    <path class="scene__cone" fill="${r}" opacity="0.6" d="M552 592L640 562L770 762H420Z"/>
    ${fill(k, rect(190, 760, 1220, 24) + rect(214, 784, 18, 172) + rect(1368, 784, 18, 172) + rect(1130, 784, 238, 150))}
    ${line(l, "M1130 834h238M1130 884h238M1226 810h46M1226 860h46M1226 910h46", 4)}
    <g transform="translate(1160 0)">${fill(r, "M274 956v-84q0 -44 48 -44t48 44v84Z")}${fill(d, "M288 956v-42h68v42Z")}${line(k, "M304 828q0 -22 18 -22t18 22M300 868h44", 5)}</g>
    <rect x="${SCREEN.x - 10}" y="${SCREEN.y - 10}" width="${SCREEN.w + 20}" height="${SCREEN.h + 20}" rx="10" fill="${l}"/>
    <rect x="${SCREEN.x}" y="${SCREEN.y}" width="${SCREEN.w}" height="${SCREEN.h}" fill="${k}"/>
    <g class="screen">${screen}<rect class="scene__caret" x="${SCREEN.x + 46}" y="${SCREEN.y + 22 + row * 17 - 7}" width="7" height="14" fill="${w}"/></g>
    ${fill(g, "M626 752H974L984 762H616Z")}
    ${fill(w, "M1012 716h48v26a20 20 0 0 1 -20 20h-8a20 20 0 0 1 -20 -20Z")}${line(w, "M1060 726h8a9 9 0 0 1 0 18h-8", 5)}${fill(r, rect(1012, 730, 48, 6))}
    <g class="scene__steam">${line(g, "M1024 704c-8-12 8-18 0-32", 3)}${line(g, "M1036 704c-8-12 8-18 0-32", 3)}${line(g, "M1048 704c-8-12 8-18 0-32", 3)}</g>
    ${fill(r, rect(1118, 740, 132, 20))}${fill(w, rect(1128, 720, 116, 20))}${fill(p, rect(1122, 702, 104, 18))}${line(k, "M1132 750h40M1142 730h30M1136 711h26", 3)}
    ${fill(w, "M1290 704h66l-8 56h-50Z")}${line(k, "M1323 704V612M1323 690Q1276 676 1268 632M1323 684Q1370 668 1380 622M1323 660Q1292 640 1294 596M1323 654Q1352 634 1350 590", 6)}
    ${fill(k, "M1268 632q-14 -20 -2 -40q18 14 14 40ZM1380 622q12 -22 -2 -42q-18 16 -10 42ZM1294 596q-12 -18 2 -38q16 16 10 38ZM1350 590q12 -18 0 -38q-18 14 -12 38ZM1323 612q-14 -20 0 -44q14 24 0 44Z")}
    ${fill(k, "M246 760v-46h44v46Z")}${line(w, "M256 712v-34M268 712l4 -44", 5)}${line(p, "M280 712l10 -36", 5)}
    <g class="lamp" id="lamp" role="button" tabindex="0" aria-pressed="true" aria-label="Desk lamp">
      <rect class="lamp__hit" x="430" y="512" width="222" height="250" rx="12" fill="transparent"/>
      ${line(w, "M468 758H532M500 758L466 642L562 548", 6)}${fill(w, "M538 578L600 526Q636 532 646 558L552 594Z")}${fill(w, round(466, 642, 6))}
      <circle class="lamp__bulb" cx="600" cy="576" r="8" fill="${a}"/>
    </g>
  </g>`;
}

function cityOutside(canvas) {
  const ctx = canvas.getContext("2d"), { x: px, y: py, w: pw, h: ph } = PANE;
  const sharp = weak ? 1.4 : 2.2, side = 60;
  const picture = (paint) => {
    const c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = (pw + side * 2) * sharp; c.height = ph * sharp;
    x.setTransform(sharp, 0, 0, sharp, (side - px) * sharp, -py * sharp);
    paint(x);
    return c;
  };
  const fill = (x, color, path) => { x.fillStyle = color; x.fill(new Path2D(path)); };
  const row = (seed, color, dark, minH, maxH, lit) => picture((x) => {
    const rnd = seeded(seed);
    let walls = "", off = "", on = "", warm = "";
    for (let bx = px - side; bx < px + pw + side;) {
      const bw = 44 + rnd() * 62, bh = minH + rnd() * (maxH - minH), by = py + ph - bh;
      walls += rect(bx, by, bw, bh + 10);
      if (rnd() > 0.6) walls += rect(bx + bw / 2 - 1, by - 14 - rnd() * 26, 2, 42);
      for (let wy = by + 12; wy < py + ph - 8; wy += 17) for (let wx = bx + 8; wx < bx + bw - 12; wx += 14) {
        const n = rnd();
        if (n < lit) { on += rect(wx, wy, 7, 9); if (n < lit * 0.35) warm += round(wx + 3.5, wy + 3.5, 1.5); } else if (n < 0.7) off += rect(wx, wy, 7, 9);
      }
      bx += bw + rnd() * 9;
    }
    fill(x, color, walls); fill(x, dark, off); fill(x, INK.r, on); fill(x, INK.a, warm);
  });
  const rnd = seeded(99);
  const layers = [
    [26, picture((x) => fill(x, INK.l, "M1060 150a34 34 0 1 0 34 46a27 27 0 1 1 -34 -46Z"))],
    [20, row(12, "#111113", "#1B1B1E", 170, 300, 0.05)],
    [13, row(31, INK.c, INK.l, 110, 225, 0.1)],
    [9, picture((x) => fill(x, INK.l, rect(px - side, 453, pw + side * 2, 8) + [0, 1, 2, 3, 4, 5].map((i) => rect(400 + i * 150, 461, 10, 70)).join("")))],
    [5, row(57, INK.l, "#3A3A40", 24, 62, 0.2)]
  ];
  const train = { body: new Path2D("M-250 424h232q14 0 18 14l4 14h-254Z"), windows: new Path2D([0, 1, 2, 3, 4, 5].map((i) => rect(-240 + i * 36, 430, 26, 10)).join("")) };
  let wet = "", falling = "";
  for (let i = 0; i < 60; i++) wet += round(px + rnd() * pw, py + rnd() * ph, 0.8 + rnd() * 1.8);
  for (let i = 0; i < 70; i++) {
    const x = px + rnd() * (pw + 40), y = py + rnd() * ph, len = 12 + rnd() * 20;
    for (const copy of [0, ph]) falling += `M${x.toFixed(1)} ${(y + copy - ph).toFixed(1)}l${(-len * 0.07).toFixed(1)} ${len.toFixed(1)}`;
  }
  const drops = new Path2D(wet), rain = new Path2D(falling);
  const runs = Array.from({ length: 9 }, (_, i) => ({ x: px + 40 + i * 82 + rnd() * 30, speed: 45 + rnd() * 70, from: rnd() * 700 }));
  let slide = 0;

  function paint(x, now, aim) {
    x.save();
    x.beginPath(); x.rect(px, py, pw, ph); x.clip();
    x.fillStyle = INK.k; x.fillRect(px, py, pw, ph);
    layers.forEach(([depth, image], i) => {
      if (i === 3) {
        x.save();
        x.translate(px + ((now / 11000) % 1) * 2100 - 350, 0);
        x.fillStyle = INK.r; x.fill(train.body); x.fillStyle = INK.a; x.fill(train.windows);
        x.restore();
      }
      x.drawImage(image, px - side - aim * depth * 1.6, py, pw + side * 2, ph);
    });
    x.lineCap = "round"; x.strokeStyle = x.fillStyle = INK.g;
    x.globalAlpha = 0.5; x.lineWidth = 1.5;
    x.save(); x.translate(0, ((now / 900) % 1) * ph); x.stroke(rain); x.restore();
    x.globalAlpha = 0.35; x.fill(drops);
    x.globalAlpha = 0.55; x.lineWidth = 2; x.beginPath();
    runs.forEach((d) => { const y = py - 60 + ((now / 1000 * d.speed + d.from) % 620); x.moveTo(d.x, y); x.lineTo(d.x + 1, y + 46); });
    x.stroke();
    x.restore();
  }
  return {
    paint,
    draw(view, w, h, now, aim, dt) {
      const dpr = Math.min(quality.dpr, 1.5), s = h / view.h * dpr;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      slide = lerp(slide, aim, ease(0.07, dt));
      if (view.y - view.h / 2 > py + ph) return;
      ctx.setTransform(s, 0, 0, s, w * dpr / 2 - view.x * s, h * dpr / 2 - view.y * s);
      paint(ctx, now, slide);
    }
  };
}

function about() {
  const section = $("#about"), stage = $("#aboutStage"), scene = $("#scene"), svg = $("#sceneSvg"), lamp = $("#lamp");
  const lensCanvas = $("#lens"), hint = $("#lampHint");
  svg.innerHTML = `<g id="camera">${drawRoom()}</g>`;
  const camera = $("#camera"), outside = cityOutside($("#outside"));

  const pressable = (el, action) => {
    el.addEventListener("click", action);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); action(); } });
  };
  pressable($("#lamp"), () => {
    const dark = scene.classList.toggle("is-dark");
    $("#lamp").setAttribute("aria-pressed", !dark);
    hint.classList.add("is-gone");
  });
  let quiet;
  pressable($("#cat"), () => {
    $("#cat").classList.add("is-talking");
    clearTimeout(quiet);
    quiet = setTimeout(() => $("#cat").classList.remove("is-talking"), 1400);
  });
  hint.textContent = mouse ? "click the lamp, or the cat" : "tap the lamp, or the cat";

  const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const tick = () => {
    const text = format.format(new Date()), [h, m, s] = text.split(":").map(Number);
    $("#aboutTime").textContent = `Chennai ${calm ? text.slice(0, 5) : text}`;
    [["#handHour", h * 30 + m / 2], ["#handMinute", m * 6], ["#handSecond", s * 6]].forEach(([id, turn]) => $(id).setAttribute("transform", `rotate(${turn} 1400 190)`));
  };
  tick();
  setInterval(() => { if (section.classList.contains("is-live")) tick(); }, 1000);

  let w = 0, h = 0, view = { x: 800, y: 500, h: 1000 };
  const covers = (box) => ({ x: box.x + box.w / 2, y: box.y + box.h / 2, h: Math.min(box.h, box.w / (w / h)) });
  const shows = (box) => ({ x: box.x + box.w / 2, y: box.y + box.h / 2, h: Math.max(box.h, box.w / (w / h)) });
  const shots = () => ({
    rain: covers({ x: PANE.x + 8, y: PANE.y + 8, w: PANE.w - 16, h: PANE.h - 16 }),
    room: w / h > 1 ? shows({ x: 60, y: 14, w: 1480, h: 980 }) : shows({ x: 446, y: 150, w: 730, h: 800 }),
    laptop: covers({ x: SCREEN.x + 4, y: SCREEN.y + 4, w: SCREEN.w - 8, h: SCREEN.h - 8 })
  });
  const between = (from, to, t) => {
    const height = from.h * Math.pow(to.h / from.h, t), k = Math.abs(to.h - from.h) < 1 ? t : (height - from.h) / (to.h - from.h);
    return { x: lerp(from.x, to.x, k), y: lerp(from.y, to.y, k), h: height };
  };
  const look = (next) => {
    view = next;
    const s = h / view.h, move = `translate(${(w / 2 - view.x * s).toFixed(2)} ${(h / 2 - view.y * s).toFixed(2)}) scale(${s.toFixed(4)})`;
    if (move !== look.last) camera.setAttribute("transform", look.last = move);
  };
  const measure = () => { w = scene.clientWidth; h = scene.clientHeight; look(shots().room); outside.draw(view, w, h, 5200, 0, 1); };
  measure();
  addEventListener("resize", measure);
  if (!motion) return;

  const first = split($("#aboutRain")), second = split($("#aboutCode"));
  const words = [];
  $$("#aboutLines p").forEach((p) => {
    const text = p.innerHTML;
    p.innerHTML = `<span class="sr-only">${text}</span><span aria-hidden="true">${p.textContent.split(/\s+/).map((word) => `<span class="lit">${escapeHtml(word)}</span>`).join(" ")}</span>`;
    words.push(...$$(".lit", p));
  });
  const rise = (letters, from, to, p) => letters.forEach((el, i) => {
    const wait = i / letters.length * 0.45, inT = clamp((p - from[0]) / (from[1] - from[0]) * 1.45 - wait, 0, 1), outT = clamp((p - to[0]) / (to[1] - to[0]) * 1.45 - wait, 0, 1);
    el.style.transform = `translateY(${((1 - inT) ** 3 * 118 - outT ** 2 * 118).toFixed(1)}%)`;
  });

  const lens = codeLens(lensCanvas, svg, outside);
  const parts = $$("[data-depth]", svg).map((el) => ({ el, depth: Number(el.dataset.depth), x: 0 }));
  const smooth = (t) => t * t * (3 - 2 * t), part = (p, a, b) => clamp((p - a) / (b - a), 0, 1);

  const idle = (dt, now) => { if (section.classList.contains("is-live")) outside.draw(view, w, h, now, 0, dt); };
  let onScreen = idle;
  onFrame((dt, now) => onScreen(dt, now));

  gsap.matchMedia().add("(min-height: 520px)", () => {
    measure();
    const hot = $("#home").classList.contains("is-hot"), LEAD = hot ? 0.8 : 0, land = section.dataset.land;
    section.dataset.land = Number(land) + LEAD;
    const time = $("#aboutTime");
    let p = null, lensOn = false;
    const run = (dt, now) => {
      background.about = false;
      if (!section.classList.contains("is-live")) return;
      const box = section.getBoundingClientRect(), lead = stage.offsetHeight * LEAD, range = box.height - innerHeight - lead;
      const early = lead / range, goal = clamp((-box.top - lead) / range, -early, 1);
      stage.style.visibility = hot && box.top > 0 ? "hidden" : "";
      if (hot && box.top > 0) { p = goal; return; }
      background.about = box.top < 2 && box.bottom > innerHeight;
      p = p === null ? goal : lerp(p, goal, ease(0.14, dt));
      if (Math.abs(goal - p) < 0.0002) p = goal;
      const shot = shots(), arrive = hot ? part(p, -early, 0.03) : 1;
      const near = { ...shot.rain, h: shot.rain.h * (hot ? lerp(1, 0.8, 1 - (1 - arrive) ** 2) : 1) };
      look(p < 0.5 ? between(near, shot.room, smooth(part(p, hot ? 0.03 : 0.07, 0.38))) : between(shot.room, shot.laptop, smooth(part(p, 0.56, 0.8))));
      rise(first, hot ? [-0.06, 0.05] : [-0.2, -0.1], [0.15, 0.25], p);
      rise(second, [0.24, 0.36], [0.57, 0.66], p);
      const flood = part(p, 0.58, 0.74), dark = part(p, 0.76, 0.83);
      scene.style.opacity = hot ? smooth(part(p, -early * 0.92, -early * 0.3)) * (1 - dark) : 1 - dark;
      time.style.opacity = p < 0 ? part(p, -0.05, 0) : "";
      scene.style.visibility = dark >= 1 ? "hidden" : "";
      stage.classList.toggle("is-room", p > 0.3 && p < 0.57);
      stage.classList.toggle("is-reading", p > 0.78);
      const read = part(p, 0.81, 0.96) * (words.length + 1);
      words.forEach((el, i) => { el.style.opacity = lerp(0.14, 1, clamp(read - i, 0, 1)); });
      const aim = mouse && pointer.on ? pointer.x / innerWidth - 0.5 : 0;
      if (dark < 1) outside.draw(view, w, h, now, mouse ? aim : Math.sin(now / 3000) * 0.2, dt);
      parts.forEach((q) => {
        const next = lerp(q.x, -aim * q.depth * 1.6, ease(0.07, dt));
        if (Math.abs(next - q.x) > 0.01) { q.x = next; q.el.setAttribute("transform", `translate(${next.toFixed(2)} 0)`); }
      });
      if (hot && p < 0) { if (lensOn) { lens.clear(); lensOn = false; } }
      else if (dark < 1) lensOn = true, lens.draw(dt, now, { view, w, h, flood, top: box.top > 0 ? box.top : 0, lampOff: scene.classList.contains("is-dark") });
    };
    onScreen = run;
    return () => {
      onScreen = idle; background.about = false;
      stage.classList.remove("is-room", "is-reading");
      scene.removeAttribute("style"); stage.style.visibility = time.style.opacity = "";
      section.dataset.land = land;
      [...first, ...second].forEach((el) => { el.style.transform = ""; });
      words.forEach((el) => { el.style.opacity = ""; });
      lens.clear();
      measure();
    };
  });
}

function codeLens(canvas, svg, outside) {
  const ctx = canvas.getContext("2d");
  const text = Object.values(HELLO).join(" ").replace(/\s+/g, "");
  const symbols = [...new Set(text)], colours = [INK.l, "#6B6B74", INK.w, INK.r, INK.p, INK.a, "#8C1A42"];
  const W = 400, H = 250;
  let pixels = null, sheet, cw = 0, ch = 0, cols = 0, rows = 0, heat, grain, size = 0, wasOn = false;

  const photo = new Image();
  photo.onload = () => {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.scale(W / 1600, H / 1000);
    outside.paint(x, 5200, 0);
    x.drawImage(photo, 0, 0, 1600, 1000);
    const data = x.getImageData(0, 0, W, H).data;
    pixels = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) {
      const [r, g, b] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]], light = (r + g + b) / 3, red = r - (g + b) / 2;
      pixels[i] = r > 190 && b < 110 && g > 110 ? 5 : red > 105 ? 4 : red > 60 ? 3 : red > 18 ? 6 : light > 185 ? 2 : light > 70 ? 1 : 0;
    }
  };
  const copy = svg.cloneNode(true);
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("viewBox", "0 0 1600 1000"); copy.setAttribute("width", W); copy.setAttribute("height", H);
  $("#camera", copy).removeAttribute("transform");
  photo.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;

  function resize(w, h) {
    size = w; canvas.width = w; canvas.height = h;
    cw = Math.max(9, w / (weak ? 90 : 122)); ch = cw * 1.5;
    cols = Math.ceil(w / cw); rows = Math.ceil(h / ch);
    heat = new Float32Array(cols * rows);
    const rnd = seeded(77);
    grain = Float32Array.from({ length: cols * rows }, rnd);
    sheet = document.createElement("canvas");
    sheet.width = Math.ceil(cw) * symbols.length; sheet.height = Math.ceil(ch) * colours.length;
    const c = sheet.getContext("2d");
    c.fillStyle = INK.k; c.fillRect(0, 0, sheet.width, sheet.height);
    c.font = `${Math.round(cw * 1.45)}px "JetBrains Mono", Consolas, monospace`; c.textAlign = "center"; c.textBaseline = "middle";
    colours.forEach((colour, y) => { c.fillStyle = colour; symbols.forEach((s, i) => c.fillText(s, (i + 0.5) * Math.ceil(cw), (y + 0.55) * Math.ceil(ch))); });
  }
  const order = [...text].map((s) => symbols.indexOf(s));

  return {
    clear() { ctx.clearRect(0, 0, canvas.width, canvas.height); },
    draw(dt, now, { view, w, h, flood, top, lampOff }) {
      if (!pixels || !w) return;
      if (size !== w || canvas.height !== Math.round(h)) resize(w, Math.round(h));
      const wander = !mouse && !pointer.on;
      const px = wander ? w * (0.5 + 0.34 * Math.sin(now / 2300)) : pointer.on ? pointer.x : -9999;
      const py = wander ? h * (0.42 + 0.22 * Math.sin(now / 1700 + 1)) : pointer.y - top;
      const reach = clamp(Math.min(w, h) * 0.2, 80, 190), cool = dt * 1.5, s = view.h / h;
      const tw = Math.ceil(cw), th = Math.ceil(ch), shimmer = Math.floor(now / 140);
      let any = false;
      if (wasOn) ctx.clearRect(0, 0, w, h);
      for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++) {
        const cx = (x + 0.5) * cw, cy = (y + 0.5) * ch, near = 1 - Math.hypot(cx - px, cy - py) / reach;
        heat[i] = Math.max(heat[i] - cool, near > 0 ? Math.min(1, near * 2.2) : 0);
        if (heat[i] <= grain[i] * 0.8 + 0.08 && flood <= grain[i] * 0.98 + 0.01) continue;
        const u = Math.floor((view.x + (cx - w / 2) * s) / 4), v = Math.floor((view.y + (cy - h / 2) * s) / 4);
        let colour = u >= 0 && v >= 0 && u < W && v < H ? pixels[v * W + u] : v >= 239 ? 0 : 6;
        if (lampOff && colour === 6) colour = 0;
        const symbol = order[(i + (grain[i] > 0.93 ? shimmer : 0)) % order.length];
        ctx.drawImage(sheet, symbol * tw, colour * th, tw, th, Math.floor(x * cw), Math.floor(y * ch), tw + 1, th + 1);
        any = true;
      }
      wasOn = any;
    }
  };
}

const HEAT = [
  { stops: [INK.a, "#EC6A5C", INK.p, INK.r, INK.d], ink: INK.d, paper: true },
  { stops: [INK.k, INK.d, INK.r, INK.p, INK.a], ink: INK.a },
  { stops: [INK.w, INK.a, INK.p, INK.r, INK.d], ink: INK.r, paper: true },
  { stops: [INK.r, INK.p, INK.a, "#F9D3A0", INK.w], ink: INK.w }
];
HEAT.forEach((h) => { h.rgb = h.stops.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)); });

function lightAngle(el, now) {
  const aim = -2.4 + Math.sin(now / 2600) * 0.55;
  if (!mouse || !pointer.on) return aim;
  const b = el.getBoundingClientRect(), lean = Math.atan2(pointer.y - b.top - b.height / 2, pointer.x - b.left - b.width / 2) - aim;
  return aim + Math.atan2(Math.sin(lean), Math.cos(lean)) * 0.75;
}

const heat = {
  shapes: new Map(),

  start() {
    if (this.gl !== undefined) return this.gl;
    this.canvas = document.createElement("canvas");
    const gl = this.gl = this.canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return null;
    const compile = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }"));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform sampler2D shape;
      uniform sampler2D warmth;
      uniform sampler2D glyphs;
      uniform vec2 size, texel, light, focus, cell;
      uniform vec3 wave;
      uniform float time, zoom, reach, bump, lines, warm, count;
      uniform vec3 now[5], next[5];
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      vec3 ramp(vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4, float v) {
        vec3 c = mix(c0, c1, smoothstep(0., .28, v));
        c = mix(c, c2, smoothstep(.22, .5, v));
        c = mix(c, c3, smoothstep(.45, .74, v));
        return mix(c, c4, smoothstep(.7, 1., v));
      }
      float heatAt(vec2 spot) {
        vec2 uv = spot / size;
        float spread = smoothstep(0., .4, warm * 1.4 - uv.x);
        uv = (uv - focus) / zoom + focus;
        vec2 q = uv / texel;
        uv += texel * vec2(sin(q.y * .07 + time * .5) + sin(q.y * .19 - time * .3) * .5, sin(q.x * .06 - time * .4)) * .9;
        vec4 here = texture2D(shape, uv);
        vec2 e = texel * 3.;
        vec2 slope = vec2(texture2D(shape, uv + vec2(e.x, 0.)).r - texture2D(shape, uv - vec2(e.x, 0.)).r,
                          texture2D(shape, uv + vec2(0., e.y)).r - texture2D(shape, uv - vec2(0., e.y)).r);
        float side = clamp(dot(slope, light) * bump, -1., 1.);
        float rings = sin(here.r * lines + side * 9. + time * .6) * .5 + .5;
        float tube = .36 + side * .62 + (rings - .5) * .11;
        float shade = texture2D(shape, uv - light * texel * reach).g;
        float ground = max(exp(-here.g * 9.) * .62, exp(-shade * 8.5) * .9);
        return mix(ground, tube, smoothstep(.1, .42, here.r)) * spread;
      }
      void main() {
        vec2 spot = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
        float grain = (hash(spot + fract(time) * 61.) - .5) * .06;
        bool changed = false;
        if (cell.x > 0.) {
          vec2 id = floor(spot / cell), middle = (id + .5) * cell;
          float chance = hash(id + 3.), far = length(middle - wave.xy);
          changed = wave.z > 0. && far < wave.z + (chance - .5) * cell.y * 4.;
          bool edge = wave.z > 0. && abs(far - wave.z) < cell.y * (2. + chance * 4.);
          if (edge || texture2D(warmth, middle / size).r > .3 + chance * .4) {
            float n = mod(id.x + id.y * ceil(size.x / cell.x), count);
            vec2 at = (vec2(mod(n, 32.), floor(n / 32.)) + fract(spot / cell)) / vec2(32., ceil(count / 32.));
            float v = clamp(.26 + heatAt(middle), 0., 1.);
            gl_FragColor = vec4(mix(next[0], ramp(next[0], next[1], next[2], next[3], next[4], v), texture2D(glyphs, at).r), 1.);
            return;
          }
        }
        float v = clamp(heatAt(spot) + grain, 0., 1.);
        gl_FragColor = vec4(changed ? ramp(next[0], next[1], next[2], next[3], next[4], v) : ramp(now[0], now[1], now[2], now[3], now[4], v), 1.);
      }`));
    gl.linkProgram(program); gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const places = {};
    this.at = (name) => places[name] || (places[name] = gl.getUniformLocation(program, name));
    ["shape", "warmth", "glyphs"].forEach((name, i) => gl.uniform1i(this.at(name), i));
    return gl;
  },

  texture(unit) {
    const gl = this.gl, made = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, made);
    for (const [k, v] of [["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"], ["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"]]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}`], gl[v]);
    return made;
  },

  shape(key, W, H, unit, paint, extra = {}) {
    const n = W * H, c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
    c.width = W; c.height = H;
    paint(x);
    const alpha = x.getImageData(0, 0, W, H).data;

    const longest = Math.max(W, H), v = new Int32Array(longest), z = new Float64Array(longest + 1), g = new Float64Array(longest);
    const distance = (inside) => {
      const f = new Float64Array(n);
      for (let i = 0; i < n; i++) f[i] = (alpha[i * 4 + 3] > 127) === inside ? 1e9 : 0;
      const line = (at, step, count) => {
        for (let i = 0; i < count; i++) g[i] = f[at + i * step];
        let k = 0; v[0] = 0; z[0] = -Infinity; z[1] = Infinity;
        for (let i = 1; i < count; i++) {
          let s;
          do { s = (g[i] + i * i - g[v[k]] - v[k] * v[k]) / (2 * i - 2 * v[k]); } while (s <= z[k] && --k > -1);
          k++; v[k] = i; z[k] = s; z[k + 1] = Infinity;
        }
        k = 0;
        for (let i = 0; i < count; i++) { while (z[k + 1] < i) k++; f[at + i * step] = (i - v[k]) ** 2 + g[v[k]]; }
      };
      for (let i = 0; i < W; i++) line(i, W, H);
      for (let i = 0; i < H; i++) line(i * W, 1, W);
      return f.map(Math.sqrt);
    };
    const into = distance(true), away = distance(false);
    const half = Math.max(1, into.reduce((a, b) => Math.max(a, b), 0) * 0.82);
    const soften = (from, passes) => {
      for (; passes > 0; passes--) {
        const next = new Float32Array(from);
        for (let y = 1; y < H - 1; y++) for (let i = y * W + 1; i < y * W + W - 1; i++) next[i] = (from[i] * 2 + from[i - 1] + from[i + 1] + from[i - W] + from[i + W]) / 6;
        from = next;
      }
      return from;
    };
    const soft = extra.soft || 9;
    const high = soften(Float32Array.from(into, (d) => { const t = Math.min(1, d / half); return Math.sqrt(1 - (1 - t) ** 2); }), soft);
    const gap = soften(Float32Array.from(away), soft);
    const data = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) { data[i * 4] = high[i] * 255; data[i * 4 + 1] = Math.min(1, gap[i] / (unit * 0.4)) * 255; data[i * 4 + 3] = 255; }
    const gl = this.gl, made = { texture: this.texture(0), W, H, reach: unit * 0.055, bump: 4, lines: 70, ...extra };
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    const spare = [...this.shapes].filter(([, m]) => !m.keep);
    if (spare.length > 28) { gl.deleteTexture(spare[0][1].texture); this.shapes.delete(spare[0][0]); }
    this.shapes.set(key, made);
    return made;
  },

  letter(text, aspect) {
    const key = `${text} ${aspect.toFixed(2)}`;
    if (this.shapes.has(key)) return this.shapes.get(key);
    const H = 240, W = Math.round(H * aspect), { px, x: left, y: base } = this.fit(text, W, H), stem = px / 215;
    return this.shape(key, W, H, px * 0.8, (x) => {
      x.font = `500 ${px}px "Clash Display", "Clash Fallback", Arial, sans-serif`;
      x.fillText(text, left, base);
    }, { soft: stem < 0.6 ? 3 : 5, bump: clamp(2.6 * stem, 1.4, 3.4), lines: stem < 0.6 ? 18 : 34 });
  },
  fit(text, W, H) {
    const pen = document.createElement("canvas").getContext("2d");
    pen.font = '500 200px "Clash Display", "Clash Fallback", Arial, sans-serif';
    const m = pen.measureText(text), wide = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, high = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const k = Math.min((W - H * 0.4) / wide, H * 0.68 / high);
    return { px: 200 * k, x: (W - wide * k) / 2 + m.actualBoundingBoxLeft * k, y: (H - high * k) / 2 + m.actualBoundingBoxAscent * k };
  },

  draw(target, shape, { now, next = now, angle = -2.4, time = 0, zoom = 1, focus = [0.5, 0.5], warm = 1, wave = [0, 0, 0], cell = 0, count = 1, most = 1400 }) {
    const w = target.clientWidth, h = target.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(quality.dpr, most / Math.max(w, h)), W = Math.round(w * scale), H = Math.round(h * scale), { gl, at } = this;
    if (target.width !== W || target.height !== H) { target.width = W; target.height = H; }
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    gl.viewport(0, 0, W, H);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shape.texture);
    gl.uniform2f(at("size"), W, H); gl.uniform2f(at("texel"), 1 / shape.W, 1 / shape.H);
    gl.uniform2f(at("light"), -Math.cos(angle), -Math.sin(angle)); gl.uniform2f(at("focus"), ...focus);
    gl.uniform2f(at("cell"), cell * 0.62 * scale, cell * scale); gl.uniform3f(at("wave"), ...wave.map((v) => v * scale));
    Object.entries({ time, zoom, warm, count, reach: shape.reach, bump: shape.bump, lines: shape.lines }).forEach(([name, value]) => gl.uniform1f(at(name), value));
    gl.uniform3fv(at("now"), now.flat()); gl.uniform3fv(at("next"), next.flat());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    target.getContext("2d").drawImage(this.canvas, 0, 0);
  },

  tile(target, text, colours, { angle, time, zoom = 1, warm = 1 }) {
    const w = target.clientWidth, h = target.clientHeight;
    if (!w || !h) return;
    if (this.start()) return this.draw(target, this.letter(text, w / h), { now: colours.rgb, angle, time, zoom, warm });
    const ctx = target.getContext("2d");
    target.width = w; target.height = h;
    ctx.fillStyle = colours.stops[0]; ctx.fillRect(0, 0, w, h);
    const at = this.fit(text, w, h);
    ctx.fillStyle = colours.stops[2]; ctx.font = `500 ${at.px}px "Clash Display", Arial, sans-serif`; ctx.fillText(text, at.x, at.y);
  }
};

const JAVA = [
  [0, "<k>public class</k> Journey <g>{</g>"],
  [1, '<k>static</k> String language <g>=</g> <s>"Scratch"</s><g>;</g>'],
  [0, ""],
  [1, "<k>public static void</k> <f>main</f><g>(</g>String<g>[]</g> args<g>) {</g>"],
  [2, 'language <g>=</g> <s>"Java"</s><g>;</g>'],
  [2, "<k>while</k> <g>(</g><k>true</k><g>) {</g>"],
  [3, "<f>learn</f><g>(</g>language<g>);</g>"],
  [2, "<g>}</g>"],
  [1, "<g>}</g>"],
  [0, ""],
  [1, "<k>static void</k> <f>learn</f><g>(</g>String name<g>) {</g>"],
  [2, 'System<g>.</g>out<g>.</g><f>println</f><g>(</g><s>"Learning "</s> <g>+</g> name<g>);</g>'],
  [1, "<g>}</g>"],
  [0, "<g>}</g>"]
];

function codeEditor() {
  const el = document.createElement("div");
  el.className = "ide";
  const paint = (html) => html.replace(/<(\/?)([ksfg])>/g, (_, end, name) => (end ? "</span>" : `<span class="ide__${name}">`));
  el.innerHTML = `
    <div class="ide__bar"><span class="ide__project">journey</span><span class="ide__config"><i class="ide__play"></i>Journey</span></div>
    <div class="ide__main">
      <div class="ide__tree"><span>journey</span><span style="--d:1">src</span><span style="--d:2" class="is-open">Journey.java</span></div>
      <div class="ide__side">
        <div class="ide__tabs"><span class="ide__tab">Journey.java</span></div>
        <div class="ide__code">${JAVA.map(([depth, html], i) => `<div class="ide__line" style="--in:${depth}"><b>${i + 1}</b><span class="ide__text">${paint(html)}</span></div>`).join("")}<span class="ide__caret"></span></div>
        <div class="ide__run"><span class="ide__runhead">Run: Journey</span>${"<span class='ide__out'>Learning Java</span>".repeat(3)}</div>
      </div>
    </div>
    <div class="ide__status"><span>Java</span><span class="ide__pos"></span></div>`;
  const lines = $$(".ide__line", el), texts = $$(".ide__text", el), caret = $(".ide__caret", el), position = $(".ide__pos", el), outs = $$(".ide__out", el);
  const lengths = texts.map((t) => t.textContent.length);
  let here = -1;
  return {
    el,
    total: lengths.reduce((a, b) => a + b, 0),
    type(n) {
      let line = 0, column = 0;
      texts.forEach((t, i) => {
        const shown = clamp(n, 0, lengths[i]);
        t.style.width = `${shown}ch`;
        if (shown) { line = i; column = shown; }
        n -= lengths[i];
      });
      if (line !== here) { lines.forEach((l, i) => l.classList.toggle("is-here", i === line)); here = line; }
      caret.style.cssText = `--line:${line};--in:${JAVA[line][0]};--col:${column}`;
      position.textContent = `${line + 1}:${JAVA[line][0] * 4 + column + 1}`;
    },
    run(n) { el.classList.toggle("is-running", n > 0); outs.forEach((o, i) => { o.style.visibility = i < n ? "visible" : "hidden"; }); },
    at(i) {
      let x = texts[i].offsetLeft, y = lines[i].offsetHeight / 2, node = lines[i];
      while (node && node !== el.parentNode) { y += node.offsetTop; if (node !== lines[i]) x += node.offsetLeft; node = node.offsetParent; }
      return { x, y };
    }
  };
}

function journey() {
  const morph = $("#morph");
  const rowsTotal = Math.max(6, CONFIG.know.length + CONFIG.learning.length);
  morph.style.setProperty("--rows", rowsTotal);

  const blocks = [
    { cls: "block--hat", c: "--ruby", html: "when flag clicked" },
    { c: "--line", html: "set <b>first</b> to <b>Scratch</b>" },
    { c: "--ruby-deep", html: "repeat forever" },
    { c: "--ruby", html: "learn <b>Java</b>", in: 1, spine: true },
    { c: "--ruby-deep", html: "next" },
    { cls: "block--end", c: "--line", html: "keep going" }
  ];
  const becomes = [3, 1, 5, 6, 7, 10];
  const ide = codeEditor();
  morph.append(ide.el);
  for (let i = 0; i < rowsTotal; i++) {
    const row = document.createElement("div");
    row.className = "morph__row";
    row.style.cssText = `--i:${i};z-index:${20 - i}`;
    const b = blocks[i], lang = CONFIG.know[i];
    if (b) row.innerHTML += `<div class="block ${b.cls || ""}" style="--c:var(${b.c});--in:${b.in || 0}">${b.spine ? '<span class="spine"></span>' : ""}<span>${b.html}</span></div>`;
    if (lang) { const el = document.createElement("div"); el.className = "lang"; el.append(makeWord(lang)); row.append(el); }
    morph.append(row);
  }
  const typed = CONFIG.learning.map((name, i) => {
    const row = $$(".morph__row", morph)[Math.min(CONFIG.know.length + i, rowsTotal - 1)];
    const el = document.createElement("div");
    el.className = "lang lang--typing";
    el.innerHTML = `<span></span><span class="lang__caret"></span>`;
    row.append(el);
    return { el, name, text: el.firstChild };
  });
  const type = (count) => {
    let left = count;
    typed.forEach((t, i) => {
      const n = clamp(left, 0, t.name.length);
      t.text.textContent = t.name.slice(0, n);
      const isHere = left > 0 && (left < t.name.length || i === typed.length - 1);
      t.el.lastChild.style.visibility = isHere || (left === 0 && i === 0 && count === 0 && !motion) ? "visible" : "hidden";
      left -= n;
    });
  };
  const total = CONFIG.learning.join("").length;
  type(total);

  morph.addEventListener("pointerdown", (e) => {
    const row = e.target.closest(".morph__row");
    if (row && !calm) row.animate([{ transform: "none" }, { transform: "translateX(18px) rotate(1deg)" }, { transform: "translateX(-6px)" }, { transform: "none" }], { duration: 420, easing: "ease-out" });
  });
  if (!motion) return;

  let atEnd = false, clock = 0;
  const typing = { n: 0 }, output = { n: 0 }, counter = { n: 0 }, drawn = {};
  let scrolling = false;
  const draw = (name, value, show) => { const n = Math.round(value); if (drawn[name] !== n) { drawn[name] = n; show(n); } };
  onFrame((dt) => {
    if (scrolling) {
      draw("typing", typing.n, ide.type);
      draw("output", output.n, ide.run);
      draw("counter", counter.n, (n) => { atEnd = n === total; clock = 0; type(n); });
    }
    if (!atEnd || !$("#journey").classList.contains("is-live")) return;
    clock = (clock + dt) % 4.2;
    const back = Math.min(3, total);
    type(clock < 2 ? total : clock < 3 ? total - Math.ceil((clock - 2) * back) : total - back + Math.floor((clock - 3) / 1.2 * (back + 1)));
  });

  const pinned = gsap.matchMedia();
  pinned.add("(min-height: 520px)", () => {
    const rnd = seeded(5);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#journey", start: () => `top ${wide.matches ? 60 : 45}%`, end: () => `bottom ${$(".journey__stage").offsetHeight * 2}px`, scrub: 0.4, invalidateOnRefresh: true }
    });
    $$(".morph__row", morph).forEach((row, i) => {
      const block = $(".block", row), letters = $$(".lang .letter", row);
      if (block) {
        tl.fromTo(block, { x: () => (rnd() - 0.2) * innerWidth * 0.4, y: () => (rnd() - 0.8) * innerHeight * 0.3, rotation: (rnd() - 0.5) * 50, opacity: 0 },
          { x: 0, y: 0, rotation: 0, duration: 0.7, ease: "back.out(1.5)" }, i * 0.22)
          .to(block, { opacity: 1, duration: 0.15 }, i * 0.22);
        tl.to(block, { x: () => ide.at(becomes[i]).x, y: () => ide.at(becomes[i]).y - row.offsetTop - row.offsetHeight / 2, scale: 0.3, duration: 0.5, ease: "power2.in" }, 2.3 + i * 0.07)
          .to(block, { opacity: 0, duration: 0.15 }, 2.65 + i * 0.07);
      }
      if (letters.length) tl.fromTo(letters, { yPercent: 118 }, { yPercent: 0, duration: 0.55, stagger: 0.03, ease: "power3.out" }, 5.35 + i * 0.12);
    });
    tl.fromTo(ide.el, { autoAlpha: 0, y: 40, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "power2.out" }, 2.25)
      .fromTo(typing, { n: 0 }, { n: ide.total, duration: 1.6 }, 2.7)
      .fromTo(output, { n: 0 }, { n: 3, duration: 0.35 }, 4.35)
      .to(ide.el, { autoAlpha: 0, y: -40, scale: 0.96, duration: 0.3, ease: "power2.in" }, 5.05);
    tl.fromTo(counter, { n: 0 }, { n: total, duration: 0.9 }, 6.35)
      .to({}, { duration: 0.6 });
    scrolling = true;
    return () => { scrolling = atEnd = false; delete drawn.counter; type(total); };
  });
}

function skills() {
  const rows = $$(".lang-row"), peek = $("#peek");

  rows.forEach((row) => row.addEventListener("click", () => {
    const open = row.getAttribute("aria-expanded") !== "true";
    rows.forEach((other) => {
      const on = other === row && open;
      other.setAttribute("aria-expanded", on);
      other.parentElement.classList.toggle("is-open", on);
    });
  }));
  const tone = (row) => HEAT[(rows.indexOf(row) + 1) % HEAT.length];
  const paintOpen = (now) => {
    const row = rows.find((other) => other.getAttribute("aria-expanded") === "true");
    if (row) { const c = $("canvas", row.parentElement); heat.tile(c, $(".lang-row__name", row).textContent, tone(row), { angle: lightAngle(c, now), time: now / 1000 }); }
  };
  if (motion) onFrame((dt, now) => { if ($("#skills").classList.contains("is-live")) paintOpen(now); });
  else rows.forEach((row) => row.addEventListener("click", () => paintOpen(0)));
  if (!motion) return;
  $("#langs").addEventListener("transitionend", (e) => { if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh(); });

  rows.forEach((row) => {
    const li = row.parentElement;
    gsap.from(row.children, { yPercent: 60, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.05, clearProps: "all", scrollTrigger: { trigger: li, start: "top 94%" } });
  });

  const head = $("#skillsHead"), key = $(".word.key", head);
  if (key) {
    head.insertAdjacentHTML("beforeend", '<svg class="ring" viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M150 4C98 -2 12 2 4 24C-3 44 72 50 122 47C176 44 203 32 196 18C186 3 116 0 60 6"/></svg>');
    const ring = $(".ring", head);
    const place = () => {
      const w = key.offsetWidth, h = key.offsetHeight;
      ring.style.cssText = `left:${key.offsetLeft - w * 0.025}px;top:${key.offsetTop + h * 0.04}px;width:${w * 1.06}px;height:${h}px`;
    };
    place();
    addEventListener("resize", place);
    document.fonts?.ready.then(place);
    gsap.fromTo($("path", ring), { strokeDashoffset: 1.1 }, { strokeDashoffset: 0, duration: 1, delay: 0.45, ease: "power2.inOut", scrollTrigger: { trigger: head, start: "top 72%", toggleActions: "play none none reverse" } });
  }

  if (!mouse) return;
  let current = null, x = 0, y = 0, turn = 0, shown = 0, letter = "", colours = HEAT[0];
  rows.forEach((row) => {
    const side = (e) => { const b = row.getBoundingClientRect(); row.style.setProperty("--from", e.clientY < b.top + b.height / 2 ? "0%" : "100%"); };
    row.addEventListener("pointerenter", side);
    row.addEventListener("pointerleave", side);
  });
  const find = () => {
    const under = pointer.on && $("#skills").classList.contains("is-live") ? document.elementFromPoint(pointer.x, pointer.y) : null;
    const row = under && under.closest(".lang-row");
    const next = row && row.getAttribute("aria-expanded") !== "true" ? row : null;
    if (next && next !== current) {
      letter = $(".lang-row__name", next).textContent; colours = tone(next);
      $("p", peek).textContent = `hello, ${$(".lang-row__name", next).textContent}`;
      $("pre", peek).innerHTML = $("pre", next.parentElement).innerHTML;
    }
    current = next;
  };
  onFrame((dt, now) => {
    if (!$("#skills").classList.contains("is-live") && shown < 0.01) return;
    find();
    if (current && shown < 0.02) { x = pointer.x; y = pointer.y; }
    const before = x;
    x = lerp(x, pointer.x, ease(0.16, dt)); y = lerp(y, pointer.y, ease(0.16, dt));
    shown = lerp(shown, current ? 1 : 0, ease(0.2, dt));
    turn = lerp(turn, clamp((x - before) * 0.5, -10, 10), ease(0.15, dt));
    peek.style.visibility = shown > 0.02 ? "visible" : "hidden";
    if (shown <= 0.02) return;
    if (letter) heat.tile($("canvas", peek), letter, colours, { angle: -2.4 + Math.sin(now / 900) * 0.9 + turn * 0.12, time: now / 1000 });
    const w = peek.offsetWidth, h = peek.offsetHeight;
    const left = x + 40 + w > innerWidth - 16 ? x - w - 40 : x + 40, top = clamp(y - h / 2, 16, innerHeight - h - 16);
    peek.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) rotate(${turn.toFixed(2)}deg) scale(${(0.7 + shown * 0.3).toFixed(3)})`;
    peek.style.opacity = shown.toFixed(2);
  });
}

const floorState = (n) => (n <= DONE ? "done" : n === DONE + 1 ? "now" : "later");
const STATE_TEXT = { done: "Completed", now: "In progress", later: "Still to come" };

const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const table = (y = 38, x = 14, w = 72) => box(x, y, w, 2.5) + box(x + 4, y, 2.5, 50 - y) + box(x + w - 6.5, y, 2.5, 50 - y);
const ROOMS = [
  { fill: table(36) + "M48 20H72L69 35H45ZM42 34H70V36.5H42ZM32 13L38 10L44 18L34 20Z", line: "M26 35.5H34M30 35.5L26 23L34 14", lamp: [[39, 20.5]] },
  { fill: box(20, 22, 60, 2) + box(20, 42, 60, 2) + box(27, 9, 5, 13) + box(33, 12, 6, 10) + box(40, 7, 4, 15) + box(60, 11, 5, 11) + box(66, 8, 6, 14) + box(30, 31, 14, 5) + box(28, 36, 18, 6) + box(54, 29, 5, 13) + box(60, 32, 6, 10) + "M45 22L50 10L54 11.5L50 22Z", cut: "M35 15H37M62 14V18" },
  { fill: box(0, 43, 100, 7) + "M40 43C38 30 42 25 46 22L45 13L49 16.5H54L58 13L57.5 22C62 27 63 35 62 43Z", line: "M61 41C72 43 74 36 70 31", cut: "M49 20.5V21.5M54 20.5V21.5" },
  { fill: table(38) + "M38 18H60V33Q60 38 55 38H43Q38 38 38 33Z", line: "M60 22H64Q68 22 68 27T62 33M44 14C41 10 47 8 44 4M52 14C49 10 55 8 52 4" },
  { fill: box(14, 26, 4, 24) + box(14, 38, 72, 7) + box(82, 33, 4, 17) + "M20 38V33Q20 31 23 31H34Q37 31 37 34V38ZM40 38Q42 30 52 30H82V38ZM48 14L52 8H56L60 14Z", line: "M54 0V8", lamp: [[54, 15.5]] },
  { fill: "M38 22Q38 10 50 10T62 22V45Q62 48 59 48H41Q38 48 38 45ZM33 30H38V45H35Q33 45 33 43ZM62 30H67V43Q67 45 65 45H62Z", line: "M46 10Q46 5 50 5T54 10", cut: "M43 32H57V42H43ZM43 21H57M50 32V35" },
  { fill: table(41) + box(29, 8, 42, 25) + "M47 33H53L55 41H45Z", cut: "M34 14H44M48 14H60M38 19H52M38 24H46M50 24H64M34 29H40" },
  { fill: dot(50, 17, 13) + box(33, 45, 34, 5) + box(36, 40, 28, 5) + box(34, 35, 30, 5), cut: "M50 9V17L56 20M38 42.5H42M36 47.5H40" },
  { fill: table(42) + box(48.5, 12, 3, 28) + box(41, 39, 18, 3) + "M34 24H40V36H37Q34 36 34 33ZM60 24H66V33Q66 36 63 36H60Z", line: "M37 25V22A13 13 0 0 1 63 22V25" },
  { fill: dot(50, 24, 2), line: "M35 37m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M66 37m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M35 37L43 23H60L50 37ZM43 23L50 37M66 37L59 17H64M40 20H46M43 23L42 20" },
  { fill: box(26, 6, 48, 29) + "M34 35L30 50H33L37 35ZM66 35L70 50H67L63 35Z", cut: "M32 11V29H68M35 26L43 20L50 23L64 12" },
  { fill: "M36 44V28Q36 25 39 25V19Q39 15 43 15H57Q61 15 61 19V25Q64 25 64 28V44ZM38 44H41V49H38ZM59 44H62V49H59ZM68 14L71 6H78L81 14Z", line: "M74.5 14V49M70 49H79", cut: "M41 27V35H59V27", lamp: [[74.5, 15.5]] },
  { fill: table(40) + "M34 40L37 23H53L56 40ZM41 23Q45 17 49 23ZM55 30L63 22L65 24L56 36ZM66 33H75L74 40H67Z", line: "M36 26C27 24 27 36 35 36M45 19V17" },
  { fill: table(40) + box(32, 24, 36, 16) + box(38, 12, 24, 12), cut: "M38 33H62M42 16H56M42 20H52", lamp: [[63.5, 28]] },
  { fill: box(16, 42, 68, 2.5) + "M44 32H56L54 42H46ZM28 35H37L36 42H29ZM63 35H72L71 42H64ZM46 32V14Q46 9 50 9T54 14V32ZM29 35Q27 26 32.5 25T36 35ZM65 35V24Q65 21 67.5 21T70 24V35Z", line: "M46 25H41V19M54 22H59V16" },
  { fill: box(35, 4, 30, 44), cut: "M39 11H53M39 18H53M39 25H53M39 32H53M39 39H53", lamp: [[60, 11], [60, 25], [60, 39]] },
  { fill: "M31 24L62 8L66 15L35 30ZM62 5L70 2L75 12L68 16ZM28 26L33 24L35 29L31 31Z", line: "M50 21V28M50 28L38 49M50 28L62 49M50 28V49" },
  { fill: table(41) + "M32 25H68Q67 38 56 39V41H44V39Q33 38 32 25Z", line: "M52 25L68 6M57 25L73 9M41 20C38 16 44 14 41 10", cut: "M37 30H63" },
  { fill: table(42) + "M35 42V39H37L39 25H36V16H39V19H41V16H44V19H46V16H49V25H46L48 39H50V42ZM56 42V39H58L60 31A4.5 4.5 0 1 1 65 31L67 39H69V42Z" },
  { fill: "M26 44H74V50H26Z" + "M42 27Q49 20 56 27L62 22V32L56 27Q49 34 42 27Z", line: "M29 10V43H71V10M29 15H71M36 43C33 38 38 36 35 31M66 43C69 39 64 37 67 33", cut: "M46.5 26V26.6" },
  { fill: box(28, 5, 44, 24) + box(47, 29, 6, 4) + "M38 37H62Q67 37 68 43T64 49Q61 49 58 45H42Q39 49 36 49T32 43Q33 37 38 37Z", cut: "M39 42H45M42 39.5V44.5M57 42V42.5M61 40V40.5M44 13L56 21M56 13L44 21" },
  { fill: dot(50, 21, 13) + "M42 46Q50 38 58 46V48H42Z" + box(49, 36, 2, 6), line: "M41 5A18 18 0 1 1 41 37", cut: "M38 21H62M50 9C43 15 43 27 50 33M50 9C57 15 57 27 50 33" },
  { fill: "M28 23A19 19 0 0 1 66 23Q62.5 20 59.5 23Q53 19 47 23Q41 19 34.5 23Q31 20 28 23ZM62 32H69V43H75Q77 43 77 48H62Z", line: "M47 4V43Q47 48 43 48T39 44" },
  { fill: box(29, 18, 42, 23) + box(20, 41, 60, 3), line: "M36 18L62 6", cut: "M40 29.5m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M52 24H65M52 29H65M52 34H58", lamp: [[64, 34]] },
  { fill: "M45 26Q40 26 41 31Q42 34 39 36Q36 40 39 44Q43 49 50 49T61 44Q64 40 61 36Q58 34 59 31Q60 26 55 26ZM47.5 7H52.5V26.2H47.5ZM46 1H54L53 8H47Z", cut: "M50 36m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M46 44H54" },
  { fill: box(38, 9, 24, 16) + box(35, 28, 30, 15) + box(40, 43, 6, 6) + box(54, 43, 6, 6) + box(47, 25, 6, 3) + dot(50, 4, 1.8), line: "M50 5V9M34 30L28 38M66 30L72 38", cut: "M44 21H56M41 34H52", lamp: [[45, 15.5], [55, 15.5]] },
  { fill: table(42) + "M42 10H54V13H52V22L62 40Q63 42 60 42H36Q33 42 34 40L44 22V13H42ZM68 26H74V39Q74 42 71 42T68 39Z", line: "M66 26H76M47 6V6.1M52 3V3.1", cut: "M41.5 32H54.5M46 37V37.1M52 36V36.1" },
  { fill: "M37 14L45 11L48 14L51 11L59 14L63 32L58 33L56 24V41H40V24L38 33L33 32Z", line: "M66 4V49M59 49H73M66 9L73 6M66 9L48 9M48 9V12M66 15L73 12", cut: "M48 15V40" },
  { fill: "M49 12L53 5H61L65 12Z" + box(58, 44, 14, 6), line: "M36 49L46 14M58 49L48 14M46 14H48M44 21H50M42 28H52M40 35H54M38 42H56M57 0V5", lamp: [[57, 13.5]] },
  { fill: box(36, 10, 28, 17) + box(43, 6, 11, 5) + box(47, 27, 6, 4), line: "M50 31L38 49M50 31V49M50 31L62 49", cut: "M50 18.5m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0", lamp: [[60.5, 13.5]] },
  { fill: "M31 17H45L43 26H33ZM55 11H69L67 20H57Z" + [[33, 30], [36, 34], [33, 38], [34, 42], [42, 30], [40, 34], [43, 38], [57, 24], [60, 28], [57, 32], [58, 37], [66, 24], [64, 29], [67, 34], [65, 39], [68, 44]].map(([x, y]) => dot(x, y, 2.3)).join(""), line: "M38 0L32 18M38 0L44 18M62 0L56 12M62 0L68 12M35 26C31 32 37 35 33 42M41 26C45 31 40 35 43 39M59 20C55 27 61 31 57 38M65 20C69 26 64 32 68 44M62 20V31" },
  { fill: box(26, 33, 48, 9) + box(30, 42, 4, 3) + box(66, 42, 4, 3) + box(20, 45, 60, 2.5) + dot(45, 18, 13.5), line: "M68 33V14L58 22", cut: "M45 18m-8.5 0a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0M45 18m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0", lamp: [[69, 37.5]] },
  { fill: box(31, 9, 38, 34), line: "M40 5V11M60 5V11", cut: "M35 17H65M37 23H41M46 23H50M55 23H59M37 29H41M46 29H50M55 29H59M37 35H41M45 34L48 37L53 31" },
  { fill: "M24 31Q28 36 34 36H66Q72 36 76 31L78 33Q73 40 66 40H34Q27 40 22 33Z" + dot(37, 44, 4) + dot(63, 44, 4) + box(35, 39, 4, 3) + box(61, 39, 4, 3) + "M42 8H58V26H42Z", cut: "M52 11L47 18H53L48 24" },
  { fill: "M30 45Q28 33 42 32H58Q62 27 69 29L74 33Q75 37 69 38L68 45ZM62 30L60 38L65 36Z" + box(22, 45, 56, 4), line: "M31 41Q24 40 26 34M72 22H77L72 27H77M80 13H86L80 19H86", cut: "M67 32.5H69" },
  { fill: "M34 17H66Q69 17 69 20V44Q69 47 66 47H34Q31 47 31 44V20Q31 17 34 17Z" + dot(38, 48, 2) + dot(62, 48, 2), line: "M43 17V10H57V17", cut: "M39 21V43M61 21V43M46 28H54V34H46Z" },
  { fill: "M50 7L74 16L50 25L26 16ZM38 22.5L50 27L62 22.5V29Q50 35 38 29Z" + box(32, 37, 36, 6) + box(35, 43, 32, 6), line: "M70 17.5V29M70 29L68 33M70 29L72 33", cut: "M36 40H42M39 46H45" },
  { fill: "M50 3Q59 11 58 24V36H42V24Q41 11 50 3ZM42 25L34 36V42L42 36ZM58 25L66 36V42L58 36ZM45 36H55L53 40H47Z" + box(36, 46, 28, 3), line: "M50 40V46", cut: "M50 18m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M50 28V33" },
  { fill: "M41 7A7.5 9 0 1 1 40.9 7ZM59 12A7.5 9 0 1 1 58.9 12ZM50 2A7.5 9 0 1 1 49.9 2Z" + box(45, 44, 10, 5), line: "M41 25L50 44M50 20V44M59 30L50 44", cut: "M45 12V14M54 6V8M63 17V19" },
  { fill: table(42) + "M34 30Q34 27 37 27H63Q66 27 66 30V42H34ZM40 18H60V27H40Z", line: "M45 18V12M50 18V12M55 18V12", cut: "M34 33Q38 37 42 33T50 33T58 33T66 33", lamp: [[45, 9.5], [50, 9.5], [55, 9.5]] }
];

function roomSvg(number, x, y, w, h) {
  const room = ROOMS[number % ROOMS.length];
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 100 50" preserveAspectRatio="xMidYMax slice">
    <path class="thing" d="${room.fill}"/>${room.line ? `<path class="thing-line" d="${room.line}"/>` : ""}${room.cut ? `<path class="thing-cut" d="${room.cut}"/>` : ""}
    ${(room.lamp || []).map(([cx, cy]) => `<circle class="bulb" cx="${cx}" cy="${cy}" r="1.8"/>`).join("")}</svg>`;
}

function floorSvg(n, w, h, tag) {
  const state = floorState(n), shaft = w < 520 ? 26 : 48;
  const count = w < 520 ? 4 : 5, room = w - shaft - tag, gap = w < 520 ? 6 : 14;
  const pw = (room - gap * (count + 1)) / count, ph = h * 0.66, py = h * 0.17;
  const f = (v) => v.toFixed(1);
  let panes = "", glow = "";

  for (let i = 0; i < count; i++) {
    const x = shaft + gap + i * (pw + gap);
    panes += `<rect class="pane" x="${f(x)}" y="${f(py)}" width="${f(pw)}" height="${f(ph)}"/>`;
    const lit = state === "done" || (state === "now" && i % 2 === (count % 2 ? 1 : 0));
    if (!lit) continue;
    glow += `<g><rect class="lit" style="--n:${i}" x="${f(x)}" y="${f(py)}" width="${f(pw)}" height="${f(ph)}"/>${roomSvg((n - 1) * 5 + i, f(x), f(py), f(pw), f(ph))}</g>`;
  }
  const W = f(w - 0.5), H = f(h - 0.5);
  return `<svg viewBox="0 0 ${f(w)} ${f(h)}" preserveAspectRatio="none" aria-hidden="true">
    <path class="shell" pathLength="1" d="M0.5 ${H}V0.5M${shaft} ${H}V0.5M${W} ${H}V0.5M0.5 0.5H${W}"/>
    <g class="panes">${panes}</g><g class="glow">${glow}</g></svg>`;
}

function semesters() {
  const list = $("#floors"), panel = $("#panel"), lift = $("#towerLift"), stage = $("#semStage"), shift = $("#towerShift");

  const sentence = `${DONE} of ${FLOORS} done${DONE < FLOORS ? `, semester ${DONE + 1} in progress` : ""}`;
  const reel = (to) => {
    const steps = [...Array(FLOORS + 1).keys(), ...Array(to + 1).keys()];
    return motion ? `<span class="reel" data-steps="${steps.length}"><i>${steps.map((s) => `<b>${s}</b>`).join("")}</i></span>` : to;
  };
  $("#counter").innerHTML = `<span class="sr-only">${sentence}</span><span aria-hidden="true">${reel(DONE)} of ${FLOORS} done${DONE < FLOORS ? `, semester ${reel(DONE + 1)} in progress` : ""}</span>`;

  for (let n = 1; n <= FLOORS; n++) {
    const state = floorState(n), li = document.createElement("li");
    li.innerHTML = `<button class="floor is-${state}" type="button" data-floor="${n}" aria-expanded="false" aria-controls="panel" aria-label="Semester ${n}, ${STATE_TEXT[state].toLowerCase()}">
      <span class="floor__art"></span>
      <span class="floor__tag" aria-hidden="true"><span class="label">sem 0${n}${state === "later" ? "" : `<em>${state === "done" ? "done" : "In progress"}</em>`}</span><i data-icon="plus"></i></span>
    </button>`;
    list.append(li);
  }
  drawIcons(list);
  const floors = $$(".floor", list);

  const setLift = (n) => { lift.style.translate = `0 ${-(n - 1) * floors[0].offsetHeight}px`; };
  function drawFloors() {
    const tag = parseFloat(getComputedStyle($(".floor__tag")).width);
    floors.forEach((el, i) => { $(".floor__art", el).innerHTML = floorSvg(i + 1, el.offsetWidth, el.offsetHeight, tag); });
    const shaft = floors[0].offsetWidth < 520 ? 26 : 48, h = floors[0].offsetHeight;
    lift.style.cssText = `width:${shaft - 12}px;height:${h * 0.56}px;left:6px;bottom:${h * 0.22}px`;
    setLift(open || Math.min(DONE + 1, FLOORS));
  }

  let open = 0;
  const body = $("#panelBody");
  const showMore = () => body.classList.toggle("has-more", body.scrollHeight - body.clientHeight - body.scrollTop > 4);
  body.addEventListener("scroll", showMore, { passive: true });
  addEventListener("resize", showMore);
  body.addEventListener("animationend", showMore);
  let painted = 0, since = 0;
  const paintNumber = (now) => {
    if (!open) { painted = 0; return; }
    if (painted !== open) { painted = open; since = now; }
    const t = now / 1000;
    heat.tile($("#panelHeat"), String(open), HEAT[{ done: 0, now: 3, later: 1 }[floorState(open)]], {
      angle: motion ? t * 1.5 : -2.4, time: t * 2.5 % 600, zoom: motion ? 1 + Math.sin(t * 2.1) * 0.06 : 1, warm: motion ? clamp((now - since) / 900, 0, 1) : 1
    });
  };
  if (motion) onFrame((dt, now) => paintNumber(now));
  function showFloor(n) {
    const data = CONFIG.semesters[n - 1] || {}, state = floorState(n);
    const names = data.subjects || [], count = `${names.length} ${names.length === 1 ? "course" : "courses"}`;
    const courses = `<ol class="courses is-${state}" aria-label="Courses">${names.map((name, i) => `<li style="--i:${i}"><i aria-hidden="true">${String(i + 1).padStart(2, "0")}</i><span>${show(name)}</span></li>`).join("")}</ol>`;
    $("#panelNumber").textContent = n;
    $("#panelState").textContent = `${STATE_TEXT[state].toLowerCase()}, ${count}`;
    $("#panelContent").innerHTML = courses + (
      state === "done" && data.learned && !isPlaceholder(data.learned) ? `<h4>one thing I learned</h4><p>${show(data.learned)}</p>` :
      state === "later" && data.goal ? `<h4>goal</h4><p>${show(data.goal)}</p>` : "");
    $("#panelBody").scrollTop = 0;
    showMore();
    if (open && open !== n && !calm) $("#panelBody").animate([{ transform: `translateX(${n > open ? 40 : -40}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
    open = n;
    floors.forEach((el, i) => el.setAttribute("aria-expanded", i + 1 === n));
    $("#panelDown").disabled = n === 1;
    $("#panelUp").disabled = n === FLOORS;
    panel.inert = false;
    panel.classList.add("is-open");
    panel.style.transform = "";
    setLift(n);
    if (!motion) paintNumber(0);
    if (!wide.matches) {
      const floor = floors[n - 1], bottom = shift.offsetTop + floor.offsetTop + floor.offsetHeight;
      shift.style.transform = `translateY(${-Math.max(0, bottom + 10 - (stage.offsetHeight - panel.offsetHeight))}px)`;
    }
  }
  const current = Math.min(DONE + 1, FLOORS);
  let closedByVisitor = false;
  const showCurrent = () => { if (!open && !closedByVisitor) showFloor(current); };
  function hidePanel(returnFocus, automatic = false) {
    if (!open) return;
    closedByVisitor = !automatic;
    const was = floors[open - 1];
    open = 0;
    panel.classList.remove("is-open");
    panel.style.transform = shift.style.transform = "";
    panel.inert = true;
    floors.forEach((el) => el.setAttribute("aria-expanded", "false"));
    setLift(Math.min(DONE + 1, FLOORS));
    if (returnFocus) was.focus({ preventScroll: true });
  }
  list.addEventListener("click", (e) => {
    const el = e.target.closest(".floor");
    if (!el) return;
    const n = Number(el.dataset.floor);
    if (n === open) hidePanel(); else { showFloor(n); $("#panelClose").focus({ preventScroll: true }); }
  });
  $("#panelClose").addEventListener("click", () => hidePanel(true));
  const step = (by) => { const n = open + by; if (open && n >= 1 && n <= FLOORS) showFloor(n); };
  $("#panelUp").addEventListener("click", () => step(1));
  $("#panelDown").addEventListener("click", () => step(-1));
  stage.addEventListener("keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape") hidePanel(true);
    if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); step(-1); }
  });
  list.addEventListener("focusin", (e) => {
    if (e.target.matches(":focus-visible") && motion && (drawn < 1 || $("#contact").getBoundingClientRect().top < innerHeight / 2)) goTo("semesters", false);
  });

  let start = null;
  panel.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || e.target.closest("button")) return;
    start = { x: e.clientX, y: e.clientY, grab: !!e.target.closest(".panel__grab") };
  });
  panel.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dy = e.clientY - start.y;
    if (start.grab && dy > 0) { panel.classList.add("is-dragging"); panel.style.transform = `translateY(${dy}px)`; }
    else if (!start.grab) $("#panelContent").style.transform = `translateX(${clamp((e.clientX - start.x) * 0.5, -70, 70)}px)`;
  });
  const endSwipe = (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y, { grab } = start;
    start = null;
    panel.classList.remove("is-dragging");
    $("#panelContent").style.transform = panel.style.transform = "";
    if (e.type === "pointercancel") return;
    if (grab && dy > 60) hidePanel();
    else if (!grab && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };
  panel.addEventListener("pointerup", endSwipe);
  panel.addEventListener("pointercancel", endSwipe);

  let ctx, drawn = 1;
  function buildScene() {
    ctx?.revert();
    hidePanel(false, true);
    drawFloors();
    const still = !motion || !tallEnough.matches;
    $$("#counter .reel").forEach((el) => { el.firstElementChild.style.transform = still ? `translateY(${(-100 * (el.dataset.steps - 1)) / el.dataset.steps}%)` : ""; });
    if (still) { drawn = 1; if (tallEnough.matches) showCurrent(); return; }
    drawn = 0;
    ctx = gsap.context(() => {
      const H = stage.offsetHeight;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
        trigger: "#semesters", start: "top 35%", end: () => `top+=${H * 1.4} top`, scrub: 0.3,
        onUpdate: (self) => {
          drawn = self.progress;
          if (drawn < 0.5) closedByVisitor = false;
          if (drawn < 0.8) hidePanel(false, true);
          else if (drawn > 0.95 && $("#contact").getBoundingClientRect().top > innerHeight * 0.75) showCurrent();
          if (!open) setLift(self.progress < 0.86 ? clamp(Math.floor(self.progress * 9.4), 1, FLOORS) : Math.min(DONE + 1, FLOORS)); }
      } });
      floors.forEach((el, i) => {
        const at = i * 0.5;
        tl.fromTo($(".shell", el), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7 }, at)
          .fromTo($$(".pane", el), { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.08 }, at + 0.3)
          .fromTo($(".floor__tag", el), { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.3 }, at + 0.35);
        const rooms = $$(".glow > g", el);
        if (rooms.length) tl.fromTo(rooms, { opacity: 0 }, { opacity: 1, duration: 0.12, stagger: 0.14 }, at + 0.8);
      });
      tl.fromTo(".tower__roof", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 4.2);
      tl.fromTo(".ground", { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0);
      $$("#counter .reel").forEach((r) => {
        const steps = Number(r.dataset.steps), last = r.firstElementChild.lastElementChild;
        last.style.display = "inline-block"; r.style.width = `${last.offsetWidth}px`; last.style.display = "";
        tl.fromTo(r.firstElementChild, { yPercent: 0 }, { yPercent: (-100 * (steps - 1)) / steps, duration: 4.4, ease: "power2.out" }, 0.2);
      });

      ScrollTrigger.create({ trigger: "#contact", start: "top 75%", onEnter: () => { hidePanel(false, true); closedByVisitor = false; }, onLeaveBack: showCurrent });
    });
  }
  buildScene();

  let width = innerWidth, height = stage.offsetHeight, timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (innerWidth === width && Math.abs(stage.offsetHeight - height) < 2) return;
      width = innerWidth; height = stage.offsetHeight;
      buildScene();
      if (motion) ScrollTrigger.refresh();
    }, 200);
  });
}

function fogWindow() {
  const section = $("#contact"), city = $("#city"), fog = $("#fog"), fogBtn = $("#fogBtn");
  const cx = city.getContext("2d"), fx = fog.getContext("2d");
  const still = document.createElement("canvas"), sx = still.getContext("2d");
  const mist = document.createElement("canvas"), mx = mist.getContext("2d");
  const rain = new Rain(), FOG = 0.5;
  let w, h, visible = false, lastTouch = 0, fogged = false, trail = null, slides = [];
  const api = { lit: 0, extra: false, traced: false, target: { x: 0, y: 0 } };

  function paintCity() {
    const c = sx, rnd = seeded(77), d = quality.dpr;
    still.width = city.width; still.height = city.height;
    c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = "#0A0A0B"; c.fillRect(0, 0, w, h);
    const glow = c.createRadialGradient(w * 0.55, h * 0.98, 0, w * 0.55, h * 0.98, Math.max(w * 0.6, h * 0.75));
    glow.addColorStop(0, "#A3194A"); glow.addColorStop(0.35, "#4A0D24"); glow.addColorStop(1, "#0A0A0B");
    c.fillStyle = glow; c.fillRect(0, 0, w, h);
    const windows = [];
    [["#2A0A17", 0.36, 0.66, 0.02], ["#160A0F", 0.24, 0.5, 0.05], ["#0A0A0B", 0.1, 0.36, 0.09]].forEach(([fill, lo, hi, chance], layer) => {
      for (let x = -10; x < w;) {
        const bw = 36 + rnd() * (w < 700 ? 46 : 84), bh = h * (lo + rnd() * (hi - lo)), y = h - bh;
        c.fillStyle = fill; c.fillRect(x, y, bw + 1, bh);
        if (rnd() > 0.6) c.fillRect(x + bw / 2, y - 26, 2, 26);
        for (let wy = y + 12; wy < h - 6; wy += 17) for (let wx = x + 8; wx < x + bw - 12; wx += 14) {
          const r = rnd();
          if (r < chance) { c.fillStyle = "#A3194A"; c.fillRect(wx, wy, 7, 10); if (r < chance / 4) { c.fillStyle = "#F2A33A"; c.fillRect(wx + 2, wy + 3, 2, 2); } }
          else if (r < 0.4) { c.fillStyle = layer === 0 ? "#3A0D20" : "#1D1015"; c.fillRect(wx, wy, 7, 10); }
          if (layer === 0) windows.push({ x: wx, y: wy });
        }
        x += bw + rnd() * 8;
      }
    });
    const pick = (fx1, fy1) => windows.reduce((best, p) => (Math.hypot(p.x - w * fx1, p.y - h * fy1) < Math.hypot(best.x - w * fx1, best.y - h * fy1) ? p : best), windows[0]);
    const light = (p, size) => { c.fillStyle = "#E0386F"; c.fillRect(p.x - 2, p.y - 2, 9 * size, 13 * size); c.fillStyle = "#F2A33A"; c.fillRect(p.x + 2 * size, p.y + 4 * size, 3, 3); };
    [[0.47, 0.42], [0.53, 0.46], [0.5, 0.5]].slice(0, api.lit).forEach(([a, b]) => light(pick(a, b), 1));
    api.target = pick(w < 900 ? 0.72 : 0.5, 0.36);
    if (api.extra) light(api.target, 1.3);
  }
  function paintMist() {
    const s1 = document.createElement("canvas"), c1 = s1.getContext("2d");
    s1.width = Math.max(8, Math.round(w / 26)); s1.height = Math.max(8, Math.round(h / 26));
    c1.imageSmoothingQuality = "high";
    c1.drawImage(still, 0, 0, s1.width, s1.height);
    mist.width = fog.width; mist.height = fog.height;
    mx.imageSmoothingQuality = "high";
    mx.drawImage(s1, 0, 0, mist.width, mist.height);
    mx.fillStyle = "rgba(46,46,51,.52)"; mx.fillRect(0, 0, mist.width, mist.height);
    const rnd = seeded(31);
    mx.fillStyle = "rgba(161,161,170,.07)";
    for (let i = 0; i < (mist.width * mist.height) / 190; i++) { mx.beginPath(); mx.arc(rnd() * mist.width, rnd() * mist.height, 0.3 + rnd() * 0.6, 0, 7); mx.fill(); }
  }
  function fogUp() {
    fx.globalCompositeOperation = "source-over";
    fx.clearRect(0, 0, fog.width, fog.height);
    fx.drawImage(mist, 0, 0);
    fogged = true; trail = null; lastTouch = performance.now();
    fog.classList.remove("is-clear");
    fogBtn.textContent = "Wipe the glass";
    slides = Array.from({ length: w < 700 ? 6 : 11 }, () => ({ x: Math.random() * fog.width, y: Math.random() * fog.height * 0.4 - 20, r: 1 + Math.random() * 1.6, wait: Math.random() * 5, v: 20 + Math.random() * 60 }));
  }
  function clearFog() { fogged = false; fog.classList.add("is-clear"); fogBtn.textContent = "Fog up the glass"; }
  function wipe(x, y) {
    if (!fogged) return;
    lastTouch = performance.now();
    fx.globalCompositeOperation = "destination-out";
    fx.lineCap = fx.lineJoin = "round";
    const from = trail || { x: x - 0.1, y };
    for (const [size, alpha] of [[92, 0.25], [70, 0.4], [50, 1]]) {
      fx.strokeStyle = `rgba(0,0,0,${alpha})`; fx.lineWidth = size * FOG * (w < 700 ? 0.85 : 1.15);
      fx.beginPath(); fx.moveTo(from.x * FOG, from.y * FOG); fx.lineTo(x * FOG, y * FOG); fx.stroke();
    }
    trail = { x, y };
  }
  function resize() {
    const box = $("#glass").getBoundingClientRect();
    if (!box.width || !box.height) return;
    if (box.width === w && Math.abs(box.height - h) < 2) return;
    w = box.width; h = box.height;
    city.width = Math.round(w * quality.dpr); city.height = Math.round(h * quality.dpr);
    fog.width = Math.round(w * FOG); fog.height = Math.round(h * FOG);
    rain.resize(w, h, Math.round(clamp((w * h) / 9000, 40, 150) * quality.rain));
    api.repaint();
    if (fogged) fogUp();
  }
  api.repaint = () => {
    if (!w || !h) return;
    paintCity(); paintMist();
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.drawImage(still, 0, 0);
  };
  api.fogUp = fogUp;
  api.touch = () => { lastTouch = performance.now(); };
  resize();
  addEventListener("resize", resize);
  if (!motion) { fog.classList.add("is-clear"); return api; }

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !visible) fogUp();
    visible = e.isIntersecting;
  }).observe($("#glass"));

  const at = (e) => { const b = $("#glass").getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  section.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") wipe(...at(e)); }, { passive: true });
  section.addEventListener("pointerleave", () => { trail = null; });
  section.addEventListener("touchstart", (e) => { trail = null; if (!e.target.closest(".card")) wipe(...at(e.touches[0])); }, { passive: true });
  section.addEventListener("touchmove", (e) => { if (!e.target.closest(".card")) wipe(...at(e.touches[0])); }, { passive: true });
  section.addEventListener("pointerdown", (e) => { if (!fogged && !e.target.closest("a, button, .card")) fogUp(); });
  fogBtn.addEventListener("click", () => (fogged ? clearFog() : fogUp()));

  onFrame((dt, now) => {
    if (!visible || !w || !h) return;
    const top = $("#glass").getBoundingClientRect().top;
    background.contact = top < 2;
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.drawImage(still, 0, 0);
    cx.setTransform(quality.dpr, 0, 0, quality.dpr, 0, 0);
    rain.draw(cx, dt, { alpha: 0.38, speed: 1.1, top });
    if (!fogged) return;
    fx.globalCompositeOperation = "destination-out";
    fx.fillStyle = "rgba(0,0,0,.9)";
    for (const s of slides) {
      if ((s.wait -= dt) > 0) continue;
      s.y += s.v * dt * (0.6 + Math.sin(now / 300 + s.r * 9) * 0.5);
      s.x += Math.sin(now / 900 + s.r * 20) * 5 * dt;
      fx.beginPath(); fx.arc(s.x, s.y, s.r, 0, 7); fx.fill();
      if (s.y > fog.height) { s.y = -5; s.x = Math.random() * fog.width; s.wait = 1 + Math.random() * 4; }
    }
    if (api.traced && now - lastTouch > 2000) clearFog();
  });
  return api;
}

const STROKES = {
  S: "M.9 .56C.84 .72 .12 .74 .12 .5C.12 .3 .9 .4 .9 .18C.9 -.06 .12 -.04 .08 .16",
  a: "M.14 .4C.2 .54 .8 .56 .8 .34V0M.8 .26C.5 .3 .14 .28 .14 .13C.14 -.04 .7 -.04 .82 .16",
  y: "M.1 .5L.5 .02M.9 .5L.42 -.12C.36 -.2 .26 -.2 .08 -.18",
  h: "M.16 .74V0M.16 .28C.2 .56 .84 .58 .84 .3V0",
  e: "M.12 .26H.88C.88 .6 .1 .6 .1 .25C.1 -.08 .8 -.06 .9 .12",
  l: "M.5 .76V0",
  o: "M.5 .5C.0 .5 .0 0 .5 0C1 0 1 .5 .5 .5"
};
function traceHello(glass) {
  if (!motion) { if (glass) glass.traced = true; return; }
  const title = $("#hello"), svg = $("#helloSvg"), word = "Say hello";
  const at = letterPositions(word), size = 100;
  const total = at[at.length - 1] * size;
  svg.setAttribute("viewBox", `0 -72 ${total.toFixed(1)} 95`);
  svg.style.width = `${at[at.length - 1]}em`;
  svg.style.height = "0.95em";
  let masks = "", letters = "";
  [...word].forEach((char, i) => {
    if (char === " ") return;
    const x0 = at[i] * size, w = (at[i + 1] - at[i]) * size;
    let isX = true;
    const d = STROKES[char].replace(/([MLCHV])|(-?[\d.]+)/g, (m, cmd, num) => {
      if (cmd) { isX = cmd !== "V"; return cmd; }
      const out = isX ? x0 + num * w : -num * size;
      isX = !isX;
      return `${out.toFixed(1)}`;
    });
    masks += `<mask id="hm${i}" maskUnits="userSpaceOnUse" x="${x0 - 15}" y="-100" width="${w + 30}" height="150"><path d="${d}" pathLength="1" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1.02"/></mask>`;
    letters += `<text x="${x0.toFixed(2)}" y="0" font-size="${size}" style="letter-spacing:0" mask="url(#hm${i})">${char}</text>`;
  });
  svg.innerHTML = `<defs>${masks}</defs>${letters}`;
  title.classList.add("is-traced");

  const tl = gsap.timeline({ paused: true, onComplete: () => { $$("text", svg).forEach((t) => t.removeAttribute("mask")); if (glass) { glass.traced = true; glass.touch(); } } });
  $$("mask path", svg).forEach((p, i) => tl.to(p, { strokeDashoffset: 0, duration: 0.34, ease: "sine.inOut" }, i * 0.2));
  ScrollTrigger.create({ trigger: title, start: "top 78%", onEnter: () => tl.play() });
}

function contactForm(glass) {
  const form = $("#form"), send = $("#sendBtn"), status = $("#formStatus"), card = $("#card"), sent = $("#sent");
  const fields = $$(".field", form).map((box) => ({ box, input: $("input, textarea", box), error: $(".field__err", box) }));

  const problem = ({ input }) => {
    const value = input.value.trim();
    if (!value) return { name: "What should I call you?", email: "I need an email to reply to.", message: "Write a line or two first." }[input.name];
    if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "That email looks incomplete. Try name@example.com.";
    return "";
  };
  const mark = (f, text) => {
    f.error.textContent = text;
    f.box.classList.toggle("is-bad", !!text);
    f.input.setAttribute("aria-invalid", !!text);
  };
  let lit = 0;
  const lights = () => {
    fields.forEach((f) => f.box.classList.toggle("is-full", !problem(f)));
    const now = fields.filter((f) => !problem(f)).length;
    if (now !== lit && glass) { lit = glass.lit = now; glass.repaint(); }
  };
  fields.forEach((f) => {
    f.input.addEventListener("input", () => { if (f.error.textContent && !problem(f)) mark(f, ""); lights(); });
    f.input.addEventListener("blur", () => { if (f.input.value.trim()) mark(f, problem(f)); });
  });

  const reveal = () => {
    const el = document.activeElement;
    if (!form.contains(el) || !window.visualViewport) return;
    const box = (el.closest(".field") || el).getBoundingClientRect(), view = visualViewport;
    const over = box.bottom + 24 - (view.offsetTop + view.height);
    if (over > 0) scrollBy({ top: over, behavior: calm ? "auto" : "smooth" });
  };
  window.visualViewport?.addEventListener("resize", reveal);
  form.addEventListener("focusin", () => setTimeout(reveal, 320));

  let sending = false;
  const busy = (on) => {
    sending = on;
    send.setAttribute("aria-disabled", on);
    $("#sendText").textContent = on ? "Sending" : "Send message";
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    status.textContent = "";
    fields.forEach((f) => mark(f, problem(f)));
    const firstBad = fields.find((f) => problem(f));
    if (firstBad) return firstBad.input.focus();

    busy(true);
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
    try {
      if (isPlaceholder(CONFIG.formspree)) throw new Error("setup");
      const reply = await fetch(CONFIG.formspree, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: stop.signal });
      if (!reply.ok) throw new Error("reply");
      send.classList.add("is-on");
      deliver();
    } catch (error) {
      status.textContent = error.message === "setup"
        ? "This form isn't connected yet, so nothing was sent. Your message is still here."
        : "That didn't send. Your message is still here, so check your connection and try again.";
      if (error.message === "setup") console.info("Add your Formspree address to CONFIG.formspree at the top of script.js.");
      busy(false);
    } finally { clearTimeout(timer); }
  });

  function finish() {
    if (glass) { glass.extra = true; glass.repaint(); }
    form.reset(); lights(); busy(false); send.classList.remove("is-on");
    form.style.visibility = "hidden";
    card.classList.add("is-flown");
    sent.hidden = false;
    sent.focus({ preventScroll: true });
    if (motion) gsap.fromTo(".sent > *", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, stagger: 0.15, ease: "power3.out", clearProps: "clipPath" });
  }

  function deliver() {
    if (!motion) return finish();
    if (document.activeElement) document.activeElement.blur();
    const box = card.getBoundingClientRect(), pane = $("#glass").getBoundingClientRect();
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "plane"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<polygon class="pl" fill="#F4F4F5" points="0,0 50,0 50,100 0,100"/><polygon class="pr" fill="#F4F4F5" points="100,0 50,0 50,100 100,100"/><polygon class="fl" fill="#A1A1AA" points="0,0 50,0 0,0"/><polygon class="fr" fill="#A1A1AA" points="100,0 50,0 100,0"/>';
    svg.style.left = `${box.left + box.width / 2 - 50}px`;
    svg.style.top = `${box.top + box.height / 2 - 50}px`;
    document.body.append(svg);
    const q = (s) => $(s, svg);
    const size = Math.min(1.9, box.width / 200);
    const goX = pane.left + glass.target.x - (box.left + box.width / 2), goY = pane.top + glass.target.y - (box.top + box.height / 2);
    gsap.timeline({ onComplete: () => { svg.remove(); finish(); } })
      .set(svg, { scaleX: box.width / 100, scaleY: box.height / 100, opacity: 0 })
      .to(svg, { opacity: 1, duration: 0.25 })
      .set(form, { visibility: "hidden" }).set(card, { background: "transparent", borderColor: "transparent" })
      .to(q(".pl"), { attr: { points: "0,38 50,0 50,100 0,100" }, duration: 0.35, ease: "power2.inOut" }, "fold")
      .to(q(".pr"), { attr: { points: "100,38 50,0 50,100 100,100" }, duration: 0.35, ease: "power2.inOut" }, "fold")
      .to(q(".fl"), { attr: { points: "0,38 50,0 50,38" }, duration: 0.35, ease: "power2.inOut" }, "fold")
      .to(q(".fr"), { attr: { points: "100,38 50,0 50,38" }, duration: 0.35, ease: "power2.inOut" }, "fold")
      .to(q(".pl"), { attr: { points: "26,60 50,0 50,82 6,96" }, duration: 0.4, ease: "power2.inOut" }, "wing")
      .to(q(".pr"), { attr: { points: "74,60 50,0 50,82 94,96" }, duration: 0.4, ease: "power2.inOut" }, "wing")
      .to(q(".fl"), { attr: { points: "36,88 50,0 50,82" }, duration: 0.4, ease: "power2.inOut" }, "wing")
      .to(q(".fr"), { attr: { points: "64,88 50,0 50,82" }, duration: 0.4, ease: "power2.inOut" }, "wing")
      .to(svg, { scaleX: size, scaleY: size, duration: 0.45, ease: "power3.inOut" }, "wing")
      .to(svg, { x: goX, duration: 1.15, ease: "power1.in" }, "fly")
      .to(svg, { y: goY, duration: 1.15, ease: "back.in(1.4)" }, "fly")
      .to(svg, { rotation: goX < 0 ? -52 : 52, duration: 0.5, ease: "power2.out" }, "fly")
      .to(svg, { scaleX: 0.05, scaleY: 0.05, duration: 1.15, ease: "power2.in" }, "fly")
      .set(card, { clearProps: "background,borderColor" });
  }

  $("#again").addEventListener("click", () => {
    sent.hidden = true; form.style.visibility = ""; card.classList.remove("is-flown");
    if (glass) { glass.extra = false; glass.repaint(); }
    fields[0].input.focus();
  });
}

function contactButtons() {
  $("#copyEmail").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    if (isPlaceholder(CONFIG.email)) return toast("Email is a placeholder. Add it at the top of script.js.");
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      flashDone(btn); toast("Email copied");
    } catch { toast(CONFIG.email); }
  });
}

function footerMark() {
  const mark = $("#footMark"), word = makeWord(CONFIG.lastName), sign = $("#logo svg").cloneNode(true);
  mark.append(word, sign);
  refitText();
  if (!motion) return mark.classList.add("is-signed");
  gsap.from($$(".letter", word), { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.035, scrollTrigger: { trigger: mark, start: "top 88%", toggleActions: "play none none reverse" } });
  ScrollTrigger.create({ trigger: mark, start: "bottom bottom", onEnter: () => mark.classList.add("is-signed"), onLeaveBack: () => mark.classList.remove("is-signed") });
}
function footerHeat() {
  const footer = $(".footer"), canvas = $("#footHeat"), mark = $("#footMark");
  if (!heat.start()) return;
  let w = 0, h = 0, shape;
  const build = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    const k = Math.min(1, (weak ? 640 : 1000) / Math.max(w, h)), style = getComputedStyle(mark), px = parseFloat(style.fontSize), at = letterPositions(CONFIG.lastName);
    const word = $(".word", mark), base = mark.offsetTop + word.offsetTop + word.offsetHeight - px * 0.16, stem = px * k / 215;
    if (shape) { heat.gl.deleteTexture(shape.texture); heat.shapes.delete("footer"); }
    shape = heat.shape("footer", Math.round(w * k), Math.round(h * k), px * k * 0.8, (x) => {
      x.scale(k, k);
      x.font = `500 ${px}px "Clash Display", "Clash Fallback", Arial, sans-serif`;
      [...CONFIG.lastName].forEach((char, i) => x.fillText(char, mark.offsetLeft + at[i] * px, base));
    }, { keep: true, soft: stem < 0.6 ? 3 : 5, bump: clamp(2.6 * stem, 1.4, 3.4), lines: stem < 0.6 ? 18 : 34 });
    footer.classList.add("is-hot");
  };
  const rise = { warm: motion ? 0 : 1 };
  const draw = (now) => heat.draw(canvas, shape, { now: HEAT[3].rgb, angle: motion ? lightAngle(canvas, now) : -2.4, time: (now / 1000) % 600, warm: rise.warm, most: weak ? 1000 : 1920 });
  const refresh = () => { if (canvas.clientWidth !== w || canvas.clientHeight !== h) build(); if (!motion) draw(0); };
  setTimeout(() => (window.requestIdleCallback || ((job) => job()))(refresh), motion ? 3500 : 0);
  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(refresh, 200); });
  if (!motion) return;
  gsap.to(rise, { warm: 1, duration: 1.6, ease: "power2.inOut", scrollTrigger: { trigger: mark, start: "top 88%", toggleActions: "play none none reverse" } });
  onFrame((dt, now) => { if (shape && footer.getBoundingClientRect().top < innerHeight) draw(now); });
}
function footerLift() {
  const btn = $("#lift");
  btn.addEventListener("click", () => {
    if (calm || btn.classList.contains("is-riding")) { goTo("home"); return; }
    const car = $(".lift__car", btn), box = car.getBoundingClientRect(), from = scrollY;
    const ride = car.cloneNode(true);
    ride.classList.add("is-ride");
    ride.style.cssText = `left:${box.left}px;top:${box.top}px`;
    document.body.append(ride);
    btn.classList.add("is-riding");
    goTo("home");
    const began = performance.now();
    let best = from;
    (function rise() {
      const y = scrollY, k = 1 - y / from;
      best = Math.min(best, y);
      ride.style.transform = `translateY(${-k * (box.top + box.height)}px)`;
      const stopped = y > best + 60 || performance.now() - began > 6000;
      if (y > 2 && !stopped) return requestAnimationFrame(rise);
      ride.remove(); btn.classList.remove("is-riding");
    })();
  });
}

function safely(part, ...args) {
  try { return part(...args); } catch (error) { console.error(`${part.name} stopped:`, error); }
}
async function start() {
  safely(fillPage);
  safely(drawIcons);
  safely(contactButtons);
  safely(navigation);
  safely(microInteractions);

  const fonts = Promise.all([document.fonts.load('500 40px "Clash Display"'), document.fonts.load('400 16px "General Sans"')]).catch(() => {});
  await Promise.race([fonts, new Promise((ok) => setTimeout(ok, 1100))]);

  safely(refitText);
  safely(startBackground);
  safely(watchSections);
  safely(intro);
  safely(hero);
  safely(headings);
  safely(about);
  safely(journey);
  safely(skills);
  safely(semesters);
  const glass = safely(fogWindow);
  safely(traceHello, glass);
  safely(contactForm, glass);
  safely(footerLift);
  safely(footerMark);
  safely(footerHeat);
  safely(pixelEdges);
  safely(skylineEdge);
  safely(waterEdge);
  safely(handOvers);
  safely(runLetters);

  onFrame(() => {
    const contactLive = $("#contact").classList.contains("is-live");
    background.covered = !!(background.hero || background.about || (contactLive && background.contact));
  });
  requestAnimationFrame(runFrames);

  fonts.then(() => { safely(refitText); if (motion) ScrollTrigger.refresh(); });
}
start();
