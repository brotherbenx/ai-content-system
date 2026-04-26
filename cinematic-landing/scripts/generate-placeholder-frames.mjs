import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const W = 1920;
const H = 1080;
const COUNT = 240;
const OUT = path.resolve("public/frames");

await mkdir(OUT, { recursive: true });

function lerp(a, b, t) { return a + (b - a) * t; }

function frame(i) {
  const t = i / (COUNT - 1);
  const cx = lerp(0.35, 0.65, t);
  const cy = lerp(0.40, 0.55, Math.sin(t * Math.PI));
  const r1Hue = lerp(20, 28, t);
  const innerL = Math.round(lerp(28, 14, t));
  const outerL = Math.round(lerp(8, 4, t));
  const ochreOpacity = lerp(0.55, 0.18, t);
  const terraOpacity = lerp(0.30, 0.12, t);
  const radius = lerp(70, 110, t);

  return Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="g1" cx="${cx * 100}%" cy="${cy * 100}%" r="${radius}%">
      <stop offset="0%" stop-color="hsl(${r1Hue}, 55%, ${innerL}%)"/>
      <stop offset="60%" stop-color="hsl(${r1Hue + 4}, 35%, ${Math.round(lerp(14, 8, t))}%)"/>
      <stop offset="100%" stop-color="hsl(20, 25%, ${outerL}%)"/>
    </radialGradient>
    <radialGradient id="g2" cx="${(1-cx)*100}%" cy="${(1-cy)*100}%" r="60%">
      <stop offset="0%" stop-color="hsl(32, 55%, 65%)" stop-opacity="${ochreOpacity}"/>
      <stop offset="100%" stop-color="hsl(32, 55%, 65%)" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g3" cx="${cx*100}%" cy="${(1-cy)*100}%" r="50%">
      <stop offset="0%" stop-color="hsl(14, 55%, 31%)" stop-opacity="${terraOpacity}"/>
      <stop offset="100%" stop-color="hsl(14, 55%, 31%)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <rect width="${W}" height="${H}" fill="url(#g3)"/>
</svg>`);
}

const pad4 = (n) => String(n).padStart(4, "0");

console.log(`Generating ${COUNT} placeholder frames at ${OUT}…`);
for (let i = 1; i <= COUNT; i++) {
  const svg = frame(i - 1);
  const out = path.join(OUT, `frame_${pad4(i)}.jpg`);
  await sharp(svg).jpeg({ quality: 78, progressive: true }).toFile(out);
  if (i % 40 === 0) console.log(`  ${i}/${COUNT}`);
}
console.log("Done.");
