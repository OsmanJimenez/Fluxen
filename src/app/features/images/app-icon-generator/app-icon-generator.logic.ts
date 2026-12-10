import { createZipBlob, ZipFileEntry } from '../../../infrastructure/archives/zip-builder';
import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface AppIconSpec {
  readonly platform: 'iOS' | 'Android';
  readonly path: string;
  readonly size: number;
}

export const APP_ICON_SPECS: readonly AppIconSpec[] = [
  { platform: 'iOS', path: 'ios/AppIcon-1024.png', size: 1024 },
  { platform: 'iOS', path: 'ios/AppIcon-180.png', size: 180 },
  { platform: 'iOS', path: 'ios/AppIcon-167.png', size: 167 },
  { platform: 'iOS', path: 'ios/AppIcon-152.png', size: 152 },
  { platform: 'iOS', path: 'ios/AppIcon-120.png', size: 120 },
  { platform: 'Android', path: 'android/playstore-512.png', size: 512 },
  { platform: 'Android', path: 'android/mipmap-xxxhdpi/ic_launcher.png', size: 192 },
  { platform: 'Android', path: 'android/mipmap-xxhdpi/ic_launcher.png', size: 144 },
  { platform: 'Android', path: 'android/mipmap-xhdpi/ic_launcher.png', size: 96 },
  { platform: 'Android', path: 'android/mipmap-hdpi/ic_launcher.png', size: 72 },
  { platform: 'Android', path: 'android/mipmap-mdpi/ic_launcher.png', size: 48 },
];

export function filterIconSpecs(includeIos: boolean, includeAndroid: boolean): AppIconSpec[] {
  return APP_ICON_SPECS.filter(
    (s) => (s.platform === 'iOS' && includeIos) || (s.platform === 'Android' && includeAndroid),
  );
}

export async function generateAppIconsZip(
  file: File,
  options: { includeIos: boolean; includeAndroid: boolean; paddingPct: number; bgColor: string; fillBg: boolean },
): Promise<{ zipBlob: Blob; count: number }> {
  const specs = filterIconSpecs(options.includeIos, options.includeAndroid);
  if (specs.length === 0) {
    throw new Error('Selecciona al menos una plataforma (iOS o Android).');
  }
  const decoded = await decodeImageFile(file);
  try {
    const entries: ZipFileEntry[] = [];
    const padFrac = Math.max(0, Math.min(30, options.paddingPct)) / 100;

    for (const spec of specs) {
      const canvas = document.createElement('canvas');
      canvas.width = spec.size;
      canvas.height = spec.size;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contexto 2D no disponible.');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (options.fillBg || spec.platform === 'iOS') {
        ctx.fillStyle = options.bgColor;
        ctx.fillRect(0, 0, spec.size, spec.size);
      } else {
        ctx.clearRect(0, 0, spec.size, spec.size);
      }

      const inner = spec.size * (1 - padFrac * 2);
      const scale = Math.min(inner / decoded.width, inner / decoded.height);
      const dw = Math.round(decoded.width * scale);
      const dh = Math.round(decoded.height * scale);
      ctx.drawImage(
        decoded.source,
        Math.round((spec.size - dw) / 2),
        Math.round((spec.size - dh) / 2),
        dw,
        dh,
      );

      const blob = await canvasToBlob(canvas, 'png');
      entries.push({ name: spec.path, blob });
    }

    const zipBlob = await createZipBlob(entries);
    return { zipBlob, count: entries.length };
  } finally {
    decoded.dispose();
  }
}
