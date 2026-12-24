// 壓圖自動化：public 下 jpg/png 轉 WebP（寬度上限 1600、品質 80）
// 用法：npm run compress:images
// 原圖保留不刪；webp 已存在且比原圖新就跳過。
import { readdir, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public';
const MAX_WIDTH = 1600;
const QUALITY = 80;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png)$/i.test(e.name)) yield p;
  }
}

let done = 0, skipped = 0, saved = 0;
for await (const file of walk(ROOT)) {
  const out = file.replace(/\.(jpe?g|png)$/i, '.webp');
  const src = await stat(file);
  const dst = await stat(out).catch(() => null);
  if (dst && dst.mtimeMs >= src.mtimeMs) { skipped++; continue; }
  await sharp(file)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(out);
  const after = (await stat(out)).size;
  saved += src.size - after;
  done++;
  console.log(`${file} ${(src.size / 1024).toFixed(0)}KB -> ${out} ${(after / 1024).toFixed(0)}KB`);
}
console.log(`完成 ${done} 張，跳過 ${skipped} 張，共省 ${(saved / 1024).toFixed(0)}KB`);
