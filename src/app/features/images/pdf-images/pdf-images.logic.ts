import * as pdfjsLib from 'pdfjs-dist';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { canvasToBlob } from '../../../infrastructure/images/canvas-io';
import { openPdfDocument } from '../../../infrastructure/pdf/pdfjs-runtime';

export interface ExtractedPdfImage {
  readonly id: string;
  readonly pageNumber: number;
  readonly fileName: string;
  readonly width: number;
  readonly height: number;
  readonly blob: Blob;
}

export function expandRawImageToRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
): Uint8ClampedArray {
  const pixelCount = width * height;
  if (data.length === pixelCount * 4) {
    return new Uint8ClampedArray(data);
  }
  const rgba = new Uint8ClampedArray(pixelCount * 4);
  if (data.length === pixelCount * 3) {
    for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
      rgba[j] = data[i];
      rgba[j + 1] = data[i + 1];
      rgba[j + 2] = data[i + 2];
      rgba[j + 3] = 255;
    }
    return rgba;
  }
  if (data.length === pixelCount) {
    for (let i = 0, j = 0; i < data.length; i++, j += 4) {
      rgba[j] = rgba[j + 1] = rgba[j + 2] = data[i];
      rgba[j + 3] = 255;
    }
    return rgba;
  }
  throw new Error('Formato de canales de imagen PDF no soportado.');
}

async function pdfImageObjToPng(obj: {
  width: number;
  height: number;
  bitmap?: ImageBitmap;
  data?: Uint8ClampedArray | Uint8Array;
}): Promise<Blob | null> {
  if (!obj || !obj.width || !obj.height) return null;
  const canvas = document.createElement('canvas');
  canvas.width = obj.width;
  canvas.height = obj.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  if (obj.bitmap) {
    ctx.drawImage(obj.bitmap, 0, 0);
    return canvasToBlob(canvas, 'png');
  }
  if (obj.data) {
    const rgba = expandRawImageToRgba(obj.data, obj.width, obj.height);
    const imgData = ctx.createImageData(obj.width, obj.height);
    imgData.data.set(rgba);
    ctx.putImageData(imgData, 0, 0);
    return canvasToBlob(canvas, 'png');
  }
  return null;
}

export async function extractEmbeddedImagesFromPdf(file: File): Promise<ExtractedPdfImage[]> {
  const doc = await openPdfDocument(file);
  const extracted: ExtractedPdfImage[] = [];
  const seenKeys = new Set<string>();

  try {
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      try {
        const opList = await page.getOperatorList();
        for (let i = 0; i < opList.fnArray.length; i++) {
          const fn = opList.fnArray[i];
          if (
            fn !== pdfjsLib.OPS.paintImageXObject &&
            fn !== pdfjsLib.OPS.paintInlineImageXObject
          ) {
            continue;
          }

          let imgObj: { width: number; height: number; bitmap?: ImageBitmap; data?: Uint8ClampedArray | Uint8Array } | null = null;
          if (fn === pdfjsLib.OPS.paintInlineImageXObject) {
            imgObj = opList.argsArray[i]?.[0] ?? null;
          } else {
            const name = String(opList.argsArray[i]?.[0] ?? '');
            const dedupeKey = `${p}:${name}`;
            if (!name || seenKeys.has(dedupeKey)) continue;
            seenKeys.add(dedupeKey);
            imgObj = await new Promise((resolve) => {
              try {
                page.objs.get(name, (val: unknown) => resolve(val as typeof imgObj));
              } catch {
                resolve(null);
              }
            });
          }

          if (!imgObj) continue;
          const blob = await pdfImageObjToPng(imgObj).catch(() => null);
          if (!blob) continue;

          const idx = extracted.length + 1;
          extracted.push({
            id: `p${p}-img${idx}`,
            pageNumber: p,
            fileName: `page-${p}-image-${idx}.png`,
            width: imgObj.width,
            height: imgObj.height,
            blob,
          });
        }
      } finally {
        page.cleanup();
      }
    }
    return extracted;
  } finally {
    await doc.destroy();
  }
}

export async function packageExtractedImagesZip(images: readonly ExtractedPdfImage[]): Promise<Blob> {
  return createZipBlob(images.map((img) => ({ name: img.fileName, blob: img.blob })));
}
