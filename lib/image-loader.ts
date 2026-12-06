/**
 * Loader do next/image para export estático: JPGs viram os WebP pré-gerados por scripts/optimize-images.mjs
 * (a menor largura disponível ≥ a pedida). PNGs e SVGs são servidos como estão.
 */
const WIDTHS = [256, 384, 640, 960, 1280, 1920];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const m = src.match(/^\/img\/([^/]+)\.jpe?g$/i);
  if (!m) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/img/opt/${m[1]}-${w}.webp`;
}
