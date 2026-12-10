// Generates the favicon and PWA icons from the OWA logo mark.
// Run: node scripts/generate-icons.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mark = readFileSync(path.join(root, "assets/brand/owa-mark.png"));
const iconsDir = path.join(root, "public/icons");
mkdirSync(iconsDir, { recursive: true });

const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

/** The mark scaled to `scale` of the canvas, centred on `background`. */
async function renderIcon(size, scale, background) {
  const inner = Math.round(size * scale);
  const icon = await sharp(mark)
    .resize(inner, inner, { fit: "contain", background: TRANSPARENT })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: icon, gravity: "center" }])
    .png()
    .toBuffer();
}

async function writeIcon(size, scale, file) {
  writeFileSync(path.join(iconsDir, file), await renderIcon(size, scale, "#ffffff"));
  console.log("wrote", file);
}

/** .ico containing PNG images (supported by every current browser). */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

await writeIcon(192, 0.72, "icon-192.png");
await writeIcon(512, 0.72, "icon-512.png");
await writeIcon(512, 0.6, "icon-512-maskable.png"); // extra padding for the adaptive-icon safe zone
await writeIcon(180, 0.72, "apple-touch-icon.png");

// Browser-tab favicon: transparent, the mark fills almost the whole square.
const favicons = [];
for (const size of [16, 32, 48]) {
  favicons.push({ size, data: await renderIcon(size, 0.96, TRANSPARENT) });
}
writeFileSync(path.join(root, "public/favicon.ico"), buildIco(favicons));
console.log("wrote favicon.ico");
writeFileSync(path.join(iconsDir, "favicon-96.png"), await renderIcon(96, 0.96, TRANSPARENT));
console.log("wrote favicon-96.png");
