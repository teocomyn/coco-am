import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/images");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (/\.(webp|jpe?g|png)$/i.test(entry.name)) {
      files.push(full);
    }
  }

  return files;
}

async function convert(file) {
  const out = file.replace(/\.(webp|jpe?g|png)$/i, ".avif");
  const outStat = await stat(out).catch(() => null);
  const inStat = await stat(file);

  if (outStat && outStat.mtimeMs >= inStat.mtimeMs) {
    return;
  }

  await sharp(file).avif({ quality: 62, effort: 4 }).toFile(out);
  console.log(`AVIF · ${path.relative(ROOT, out)}`);
}

const files = await walk(ROOT);
await Promise.all(files.map(convert));
console.log(`Done · ${files.length} source image(s) processed.`);
