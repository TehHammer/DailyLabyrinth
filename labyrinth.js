// Generates 4 images from today's date. Same date = same images; new day = new images.

const SIZE = 480;

// Turn today's date into a number (the "seed"). Uses the visitor's local date.
function dateSeed(d = new Date()) {
  const key = `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`;
  let h = 2166136261;
  for (const ch of key) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// Small seeded random number generator (mulberry32).
function makeRng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makePalette(rand) {
  const base = rand() * 360;
  return [0, 35, 160, 200].map(offset =>
    `hsl(${(base + offset) % 360}, ${55 + rand() * 30}%, ${40 + rand() * 25}%)`);
}

// --- Four different styles ---------------------------------------------

function circles(ctx, rand, pal) {
  ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 40; i++) {
    ctx.globalAlpha = 0.35 + rand() * 0.5;
    ctx.fillStyle = pal[1 + Math.floor(rand() * 3)];
    ctx.beginPath();
    ctx.arc(rand() * SIZE, rand() * SIZE, 15 + rand() * 80, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function stripes(ctx, rand, pal) {
  let x = 0;
  while (x < SIZE) {
    const w = 10 + rand() * 60;
    ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
    ctx.fillRect(x, 0, w, SIZE);
    x += w;
  }
  ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, rand() * SIZE);
    ctx.bezierCurveTo(SIZE / 3, rand() * SIZE, SIZE * 2 / 3, rand() * SIZE, SIZE, rand() * SIZE);
    ctx.stroke();
  }
}

function grid(ctx, rand, pal) {
  const n = 6, s = SIZE / n;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
    ctx.fillRect(c * s, r * s, s, s);
    ctx.fillStyle = pal[Math.floor(rand() * pal.length)];
    ctx.beginPath();
    if (rand() < 0.5) ctx.arc(c * s + s / 2, r * s + s / 2, s * 0.35, 0, Math.PI * 2);
    else { ctx.moveTo(c * s, r * s + s); ctx.lineTo(c * s + s, r * s + s); ctx.lineTo(c * s + s / 2, r * s + s * 0.2); }
    ctx.fill();
  }
}

function flow(ctx, rand, pal) {
  ctx.fillStyle = "#101014"; ctx.fillRect(0, 0, SIZE, SIZE);
  const a = rand() * 6, b = 0.004 + rand() * 0.008;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 160; i++) {
    let x = rand() * SIZE, y = rand() * SIZE;
    ctx.strokeStyle = pal[i % pal.length]; ctx.globalAlpha = 0.6;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 80; s++) {
      const ang = Math.sin(x * b + a) * 3 + Math.cos(y * b * 1.3) * 3;
      x += Math.cos(ang) * 4; y += Math.sin(ang) * 4;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

const styles = [circles, stripes, grid, flow];

// --- Build the page -----------------------------------------------------

const today = new Date();
document.getElementById("date").textContent =
  today.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) + " (UTC)";

const gallery = document.getElementById("gallery");
const seed = dateSeed(today);

styles.forEach((draw, i) => {
  const rand = makeRng(seed + i * 1013);   // each image gets its own stream
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Generated image ${i + 1} of 4`);
  draw(canvas.getContext("2d"), rand, makePalette(rand));
  gallery.appendChild(canvas);
});
