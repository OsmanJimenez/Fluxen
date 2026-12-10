import { createZipBlob, ZipFileEntry } from '../../../infrastructure/archives/zip-builder';
import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';
import { encodeMultiSizeIco, IcoPngFrame } from '../../../infrastructure/images/ico-encoder';

export interface FaviconTarget {
  readonly fileName: string;
  readonly size: number;
  readonly includeInIco?: boolean;
}

export const FAVICON_TARGETS: readonly FaviconTarget[] = [
  { fileName: 'favicon-16x16.png', size: 16, includeInIco: true },
  { fileName: 'favicon-32x32.png', size: 32, includeInIco: true },
  { fileName: 'favicon-48x48.png', size: 48, includeInIco: true },
  { fileName: 'apple-touch-icon.png', size: 180 },
  { fileName: 'android-chrome-192x192.png', size: 192 },
  { fileName: 'android-chrome-512x512.png', size: 512 },
];

export function buildFaviconHtmlTags(themeColor: string): string {
  return [
    '<link rel="icon" href="/favicon.ico" sizes="any">',
    '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
    '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
    `<meta name="theme-color" content="${themeColor}">`,
  ].join('\n');
}

export function buildWebManifestJson(appName: string, themeColor: string, bgColor: string): string {
  return JSON.stringify(
    {
      name: appName || 'Mi Aplicación',
      short_name: appName || 'App',
      icons: [
        { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: themeColor,
      background_color: bgColor,
      display: 'standalone',
    },
    null,
    2,
  );
}

export async function generateFaviconBundleZip(
  file: File,
  appName: string,
  themeColor: string,
  bgColor: string,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const entries: ZipFileEntry[] = [];
    const icoFrames: IcoPngFrame[] = [];

    for (const target of FAVICON_TARGETS) {
      const canvas = document.createElement('canvas');
      canvas.width = target.size;
      canvas.height = target.size;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contexto 2D no disponible.');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, target.size, target.size);

      const scale = Math.min(target.size / decoded.width, target.size / decoded.height);
      const dw = Math.round(decoded.width * scale);
      const dh = Math.round(decoded.height * scale);
      ctx.drawImage(
        decoded.source,
        Math.round((target.size - dw) / 2),
        Math.round((target.size - dh) / 2),
        dw,
        dh,
      );

      const pngBlob = await canvasToBlob(canvas, 'png');
      entries.push({ name: target.fileName, blob: pngBlob });
      if (target.includeInIco) {
        icoFrames.push({
          size: target.size,
          pngBytes: new Uint8Array(await pngBlob.arrayBuffer()),
        });
      }
    }

    const icoBytes = encodeMultiSizeIco(icoFrames);
    entries.push({
      name: 'favicon.ico',
      blob: new Blob([icoBytes as BlobPart], { type: 'image/x-icon' }),
    });
    entries.push({
      name: 'site.webmanifest',
      blob: new Blob([buildWebManifestJson(appName, themeColor, bgColor)], {
        type: 'application/manifest+json',
      }),
    });

    return await createZipBlob(entries);
  } finally {
    decoded.dispose();
  }
}
