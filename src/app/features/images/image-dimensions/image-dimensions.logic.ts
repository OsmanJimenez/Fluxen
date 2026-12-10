import { decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface ImageDimensionsReport {
  readonly fileName: string;
  readonly mimeType: string;
  readonly byteSize: number;
  readonly width: number;
  readonly height: number;
  readonly ratioLabel: string;
  readonly decimalRatio: number;
  readonly megapixels: number;
  readonly orientation: 'Horizontal (Landscape)' | 'Vertical (Portrait)' | 'Cuadrada (Square)';
  readonly print300DpiCm: string;
  readonly print150DpiCm: string;
  readonly print72DpiCm: string;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function buildDimensionsReport(
  fileName: string,
  mimeType: string,
  byteSize: number,
  width: number,
  height: number,
): ImageDimensionsReport {
  if (width <= 0 || height <= 0) {
    throw new Error('Las dimensiones de la imagen deben ser positivas.');
  }
  const d = gcd(width, height);
  const rw = width / d;
  const rh = height / d;
  const decimalRatio = Number((width / height).toFixed(3));
  const megapixels = Number(((width * height) / 1_000_000).toFixed(2));
  const orientation =
    width > height
      ? 'Horizontal (Landscape)'
      : height > width
        ? 'Vertical (Portrait)'
        : 'Cuadrada (Square)';

  const toCm = (dpi: number) =>
    `${((width / dpi) * 2.54).toFixed(1)} × ${((height / dpi) * 2.54).toFixed(1)} cm`;

  return {
    fileName,
    mimeType: mimeType || 'image/*',
    byteSize,
    width,
    height,
    ratioLabel: `${rw}:${rh}`,
    decimalRatio,
    megapixels,
    orientation,
    print300DpiCm: toCm(300),
    print150DpiCm: toCm(150),
    print72DpiCm: toCm(72),
  };
}

export async function inspectImageDimensions(file: File): Promise<ImageDimensionsReport> {
  const decoded = await decodeImageFile(file);
  try {
    return buildDimensionsReport(
      file.name,
      file.type,
      file.size,
      decoded.width,
      decoded.height,
    );
  } finally {
    decoded.dispose();
  }
}
