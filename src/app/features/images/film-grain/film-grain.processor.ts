export function applyFilmGrain(src: Uint8ClampedArray, _w: number, _h: number, amount: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const amt = Math.max(0, Math.min(100, amount));
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  let seed = 1337;
  for (let i = 0; i < out.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const delta = ((seed / 0xffffffff) - 0.5) * 2 * amt;
    out[i] = clamp(out[i] + delta);
    out[i + 1] = clamp(out[i + 1] + delta);
    out[i + 2] = clamp(out[i + 2] + delta);
  }
  return out;
}
