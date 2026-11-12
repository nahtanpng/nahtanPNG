// Light-to-dark ramp tuned for small sizes: few, clearly distinct density steps.
export const PHOTO_RAMP = " .:-=+*#%@";

// Samples the image into a cols x rows grid of luminance values in [0, 1],
// stretched so the photo uses the whole range (a dull photo otherwise collapses
// into two or three characters).
export function imageToLuma(img: HTMLImageElement, cols: number, rows: number): number[][] | null {
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  // The avatar is square but characters are ~2x taller than wide, so take the centered square
  // of the source (same framing as the photo's object-cover) and let the grid stretch it back.
  const side = Math.min(img.naturalWidth, img.naturalHeight);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, cols, rows);

  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, cols, rows).data;
  } catch {
    return null;
  }

  const luma: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    luma.push((0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255);
  }

  // Percentile stretch: ignore the extreme 3% on each side, then apply a mild gamma.
  const sorted = [...luma].sort((a, b) => a - b);
  const low = sorted[Math.floor(sorted.length * 0.03)];
  const high = sorted[Math.floor(sorted.length * 0.97)];
  const range = Math.max(0.05, high - low);

  const grid: number[][] = [];
  for (let y = 0; y < rows; y++) {
    grid.push(
      luma.slice(y * cols, (y + 1) * cols).map((v) => Math.pow(Math.min(1, Math.max(0, (v - low) / range)), 0.85)),
    );
  }
  return grid;
}

// On a dark theme the text is light, so bright pixels should be dense characters;
// on a light theme the text is dark, so the mapping flips.
export function lumaToAscii(grid: number[][], invert: boolean): string[][] {
  const last = PHOTO_RAMP.length - 1;
  return grid.map((row) =>
    row.map((v) => PHOTO_RAMP[Math.round((invert ? 1 - v : v) * last)]),
  );
}
