/**
 * Gera versões WebP das fotos JPG de public/img em várias larguras (public/img/opt/<nome>-<largura>.webp).
 * Roda antes do dev e do build (predev/prebuild). Os PNGs com transparência (arranjos) ficam como estão.
 * O lib/image-loader.ts aponta o next/image para esses arquivos.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const WIDTHS = [256, 384, 640, 960, 1280, 1920];
const src = path.resolve("public/img");
const out = path.join(src, "opt");
await mkdir(out, { recursive: true });

let made = 0;
for (const file of await readdir(src)) {
  if (!/\.jpe?g$/i.test(file)) continue;
  const name = file.replace(/\.jpe?g$/i, "");
  const input = path.join(src, file);
  const inTime = (await stat(input)).mtimeMs;
  for (const w of WIDTHS) {
    const target = path.join(out, `${name}-${w}.webp`);
    const exists = await stat(target).then((s) => s.mtimeMs >= inTime, () => false);
    if (exists) continue;
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
    made++;
  }
}
console.log(`optimize-images: ${made} arquivo(s) WebP gerado(s)`);
