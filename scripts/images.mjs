// Builds responsive WebP files from the school's own photos (scripts/photos, taken from the current site) into public/img.
// Run once after changing photos: node scripts/images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = path.resolve("scripts/photos");
const out = path.resolve("public/img");
fs.mkdirSync(out, { recursive: true });

// [source, output name, widths, optional crop]
const jobs = [
  ["reading2.jpg", "frontis", [400, 480], { left: 290, top: 0, width: 480, height: 600 }],
  ["learn.jpg", "kruhlyi-stil", [480, 780]],
  ["transfermainpage.jpg", "avtobus", [640, 1024, 1389]],
  ["orchestra.png", "orkestr", [768, 1280, 1920]],
  ["foodlast.jpg", "kukhnia", [480, 810]],
  ["culture.jpg", "ekskursii", [480, 800]],
  ["art.jpg", "mystetstvo", [480, 800]],
  ["uniform.jpg", "forma", [400, 594]],
];

for (const [file, name, widths, crop] of jobs) {
  for (const w of widths) {
    let img = sharp(path.join(src, file)).rotate();
    if (crop) img = img.extract(crop);
    const info = await img
      .resize({ width: w, withoutEnlargement: true })
      .normalise({ lower: 1, upper: 99 })
      .webp({ quality: 76 })
      .toFile(path.join(out, `${name}-${w}.webp`));
    console.log(`${name}-${w}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
  }
}

fs.copyFileSync(path.join(src, "logoSite.svg"), path.resolve("public/logo.svg"));
await sharp(path.join(src, "apple-touch-icon.png")).resize(32).png().toFile(path.resolve("public/favicon.png"));
fs.copyFileSync(path.join(src, "apple-touch-icon.png"), path.resolve("public/apple-touch-icon.png"));
console.log("ok");
