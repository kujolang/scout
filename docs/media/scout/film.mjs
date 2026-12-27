import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";

const W = 1920,
  H = 1080,
  canvas = createCanvas(W, H),
  c = canvas.getContext("2d");
const hero = await loadImage("hero.webp");
const proof = JSON.parse(readFileSync("proof.json", "utf8"));
const ink = "#090909",
  white = "#fff",
  gray = "#dedede";
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 4;
function box(x, y, w, h, col = ink) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, col = ink, align = "left") {
  c.font = size + 'px "Departure Mono"';
  c.fillStyle = col;
  c.textAlign = align;
  c.fillText(String(str), x, y);
}
function tag(str, x, y, size = 40) {
  c.font = size + 'px "Departure Mono"';
  box(x, y, c.measureText(str).width + 42, size + 32);
  text(str, x + 21, y + size + 8, size, white);
}
function title(t, end) {
  // Reveal the website's print in alternating bands.
  for (let i = 0; i < 54; i++) {
    const x = 1920 * (1 - ease((t - 0.12 * (i % 3) - 0.003 * i) / 0.7));
    c.save();
    c.beginPath();
    c.rect(x, 20 * i, 1920, 20);
    c.clip();
    c.drawImage(hero, 0, 0, W, H);
    c.restore();
  }
  const grad = c.createLinearGradient(725, 0, 1110, 0);
  grad.addColorStop(0, white);
  grad.addColorStop(1, "rgba(255,255,255,0)");
  box(0, 0, 1110, H, grad);
  const y = 439 + 92 * (1 - ease(t / 0.57));
  if (end) logo(c, 112, y - 111, 118);
  else tag("KUJO  /  CODEBASE MAP", 111, 180, 33);
  text("Scout", end ? 261 : 103, y, end ? 145 : 180);
  if (t > 0.26) {
    if (end) {
      tag("github.com/kujolang/scout", 112, 551, 43);
      text("BUILT WITH KUJO", 113, 759, 37);
    } else {
      text("Map your repo.", 111, 600, 73);
      tag("One local run.", 110, 661, 64);
      text("$ scout ./kujo", 111, 884, 46);
    }
  }
}
function heading(a, b) {
  text(a, 107, 114, 37);
  text(b, 1813, 114, 34, ink, "right");
  box(110, 151, 1700, 4);
}
function ring(x, y, r, w = 5, col = ink) {
  if (r <= 0) return;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = col;
  c.lineWidth = w;
  c.stroke();
}
function dot(x, y, r, col = ink) {
  if (r <= 0) return;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = col;
  c.fill();
}

async function hook(t) {
  const f = Math.min(119, Math.floor(t * 24));
  const dial = await loadImage("frames/" + f + ".png");
  c.drawImage(dial, 480, 0, 960, 1080, 910, 0, 960, 1080);
  const count = Math.round(proof.total_files * clamp((f / 24 - 0.14) / 2.91));
  // Keep the 780 data points out of the Bloodshot UI view allocation budget.
  c.save();
  c.globalCompositeOperation = "multiply";
  for (let i = 0; i < proof.total_files; i++) {
    const j = i % 10,
      angle = 2 * Math.PI * (Math.floor(i / 10) / 78 - 0.25);
    const radius = 184 + 26.6 * j;
    const size = 8 + j * 0.8;
    box(
      Math.round(1390 + Math.cos(angle) * radius - size / 2),
      Math.round(540 + Math.sin(angle) * radius - size / 2),
      Math.round(size),
      Math.round(size),
      i < count ? ink : "#e4e4e4",
    );
  }
  c.restore();
  text(count, 1390, 586, 136, ink, "center");
  tag("KUJO 1.11.0  /  SRC + TESTS", 105, 180, 35);
  text("780 code", 95, 456, 139);
  text("files.", 95, 605, 139);
  const p = ease((t - 1.43) / 0.52);
  c.save();
  c.globalAlpha = p;
  text("Which two do you", 108, 757 + 38 * (1 - p), 68);
  tag("open first?", 110, 795 + 38 * (1 - p), 64);
  c.restore();
}
function overview(t) {
  heading("KUJO 1.11.0  /  SRC + TESTS", "SCOUT  /  llms.txt");
  const { Rust, Kujo } = proof.languages;
  const counts = [Rust, Kujo, proof.total_files - Rust - Kujo];
  const names = ["Rust", "Kujo", "Other"];
  const p = ease(t / 1.12);
  text("780", 97, 571, 279);
  text("code files", 111, 694, 82);
  text("16 language labels", 116, 803, 42);
  let angle = -Math.PI / 2;
  counts.forEach((n, i) => {
    const length = (n / proof.total_files) * Math.PI * 2,
      color = [ink, "#676767", "#b8b8b8"][i];
    c.strokeStyle = color;
    c.lineWidth = 104;
    c.beginPath();
    c.arc(1085, 540, 230, angle, angle + Math.max(0, (length - 0.032) * p));
    c.stroke();
    angle += length;
    const y = 424 + 135 * i;
    box(1424, y - 43, 37, 37, color);
    text(names[i], 1480, y, 47);
    text(Math.round(n * p), 1813, y, 49, ink, "right");
  });
  text("files", 1085, 562, 55, ink, "center");
}
function problem(t) {
  heading("THE TASK", "OPERATOR PRECEDENCE");
  text("Which binds first?", 960, 362, 122, ink, "center");
  const a = ease((t - 0.55) / 0.55),
    b = ease((t - 1.4) / 0.46);
  const parts = ["1", "+", "2", "*", "3"];
  parts.forEach((v, i) => {
    const x = 456 + i * 252;
    if (i === 1 || i === 3) ring(x, 603, 121 * [a, b][(i - 1) / 2], 6);
    text(v, x, 671, 190, ink, "center");
  });
  c.save();
  c.globalAlpha = b;
  text("addition", 708, 847, 46, ink, "center");
  text("multiplication", 1212, 847, 46, ink, "center");
  c.restore();
}
function files(t, test) {
  heading(
    "FILE_TREE.md  /  SELECTED ENTRIES",
    test ? "02   TEST" : "01   IMPLEMENTATION",
  );
  const x = 121;
  ring(157, 267, 28, 6);
  c.save();
  c.translate(177, 288);
  c.rotate(0.8);
  box(0, -3, 28, 6);
  c.restore();
  text(
    "parser".slice(0, test ? 6 : Math.floor(6 * clamp((t + 0.04) / 0.59))),
    231,
    291,
    67,
  );
  box(110, 334, 1700, 3);
  const selected = test ? 1 : 0;
  for (let i = 0; i < 2; i++) {
    const p = test ? 1 : ease((t - 0.53 - i * 0.12) / 0.54),
      y = 390 + i * 133;
    c.save();
    c.globalAlpha = p;
    c.translate(80 * (1 - p), 0);
    if (i === selected) box(110, y, 1700, 114);
    const col = i === selected ? white : ink;
    text(proof.paths[i], x + 20, y + 80, 62, col);
    text(i ? "5 KB" : "97 KB", 1768, y + 78, 46, col, "right");
    c.restore();
  }
  const p = ease((t - (test ? 0.24 : 1.32)) / 0.55);
  c.save();
  c.globalAlpha = p;
  c.translate(0, (1 - p) * 32);
  if (test) {
    text("1 + 2 * 3", 113, 831, 83);
    text("→", 716, 831, 84);
    text("1 + (2 * 3)", 918, 831, 83);
  } else {
    text("parse_binary()", 110, 805, 72);
    text("src/parser.rs  /  line 1545", 115, 879, 37);
  }
  c.restore();
}
function handoff(t) {
  heading("AGENT HANDOFF", "KUJO 1.11.0");
  text("Start here.", 99, 355, 132);
  const rows = [
    ["Overview", "llms.txt"],
    ["Source", proof.paths[0]],
    ["Test", proof.paths[1]],
  ];
  rows.forEach(([k, v], i) => {
    const y = 495 + i * 145,
      p = ease((t - 0.08 - i * 0.46) / 0.54);
    if (i !== 2) box(163, y, 4, 145, gray);
    dot(165, y, 27, white);
    ring(165, y, 24, 5);
    dot(165, y, 15 * p);
    c.save();
    c.globalAlpha = p;
    text(k, 235, y + 18, 46);
    text(v, 600 + 78 * (1 - p), y + 18, 64);
    c.restore();
  });
}
const cuts = [4.77, 8.45, 12.51, 16.41, 20.86, 24.21, 28.82];
async function draw(t) {
  box(0, 0, W, H, white);
  const i = cuts.filter((x) => t >= x).length,
    u = t - (cuts[i - 1] || 0);
  if (!i) await hook(u);
  else if (i === 1 || i === 7) title(u, i === 7);
  else if (i === 2) overview(u);
  else if (i === 3) problem(u);
  else if (i === 4 || i === 5) files(u, i === 5);
  else handoff(u);
  for (const at of cuts) {
    if (at === 20.86) continue;
    const q = (t - at + 0.2) / 0.4;
    if (q <= 0 || q >= 1) continue;
    const r = 2530 * q;
    if (q < 0.5) dot(960, 540, r);
    else ring(960, 540, r - 632.5, 1265, ink);
  }
}
if (process.argv.includes("preview")) {
  for (const t of [3, 7, 11, 15, 19, 23, 27, 31]) {
    if (t === 3 && process.argv.includes("--no-insert")) continue;
    await draw(t);
    writeFileSync(
      "preview" + String(t).padStart(2, "0") + ".png",
      canvas.toBuffer("image/png"),
    );
  }
} else
  for (let i = 0; i < 768; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
