import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { getFileExtension, replaceFileExtension } from '../../core/utilities/file-magic';

export class CanvasImageEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const outputs: EngineOutputFile[] = [];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) {
        throw new DOMException('Operación cancelada.', 'AbortError');
      }
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round((i / files.length) * 100),
        stage: `Procesando imagen ${i + 1} de ${files.length}: ${file.name}`,
      });

      const output = await this.processSingle(operationId, file, params);
      outputs.push(output);
    }

    onProgress({ mode: 'determinate', percent: 100, stage: 'Imágenes procesadas' });

    const totalIn = files.reduce((s, f) => s + f.size, 0);
    const totalOut = outputs.reduce((s, o) => s + o.blob.size, 0);
    const deltaPct = totalIn > 0 ? Math.round(((totalIn - totalOut) / totalIn) * 100) : 0;

    return {
      outputs,
      summary: {
        'Archivos procesados': outputs.length,
        'Variación de tamaño': deltaPct >= 0 ? `-${deltaPct}%` : `+${Math.abs(deltaPct)}%`,
      },
    };
  }

  private async processSingle(
    operationId: string,
    file: File,
    params: Readonly<Record<string, unknown>>
  ): Promise<EngineOutputFile> {
    const decoded = await this.decodeImage(file);
    let targetWidth = decoded.width;
    let targetHeight = decoded.height;
    let targetMime = 'image/png';
    let targetExt = 'png';
    let quality = Number(params['quality'] ?? 85) / 100;
    let fillBg: string | null = null;

    const srcExt = getFileExtension(file.name);

    const applyResizeParams = () => {
      const reqW = Number(params['width'] ?? 0);
      const reqH = Number(params['height'] ?? 0);
      const scalePct = Number(params['scalePercent'] ?? 100);
      const keepAspect = params['keepAspectRatio'] !== false;

      if (reqW > 0 || reqH > 0) {
        if (reqW > 0 && reqH > 0) {
          if (keepAspect) {
            const ratio = Math.min(reqW / decoded.width, reqH / decoded.height);
            targetWidth = Math.max(1, Math.round(decoded.width * ratio));
            targetHeight = Math.max(1, Math.round(decoded.height * ratio));
          } else {
            targetWidth = reqW;
            targetHeight = reqH;
          }
        } else if (reqW > 0) {
          targetWidth = reqW;
          targetHeight = keepAspect
            ? Math.max(1, Math.round((decoded.height * reqW) / decoded.width))
            : decoded.height;
        } else if (reqH > 0) {
          targetHeight = reqH;
          targetWidth = keepAspect
            ? Math.max(1, Math.round((decoded.width * reqH) / decoded.height))
            : decoded.width;
        }
      } else if (Number.isFinite(scalePct) && scalePct > 0 && scalePct !== 100) {
        targetWidth = Math.max(1, Math.round((decoded.width * scalePct) / 100));
        targetHeight = Math.max(1, Math.round((decoded.height * scalePct) / 100));
      }
    };

    switch (operationId) {
      case 'convert-universal': {
        const target = String(params['targetFormat'] ?? 'webp');
        if (target === 'jpg') {
          targetMime = 'image/jpeg';
          targetExt = 'jpg';
          fillBg = String(params['backgroundColor'] ?? '#ffffff');
        } else if (target === 'png') {
          targetMime = 'image/png';
          targetExt = 'png';
          quality = 1;
        } else {
          targetMime = 'image/webp';
          targetExt = 'webp';
        }
        applyResizeParams();
        break;
      }
      case 'convert-to-jpg': {
        targetMime = 'image/jpeg';
        targetExt = 'jpg';
        fillBg = String(params['backgroundColor'] ?? '#ffffff');
        break;
      }
      case 'convert-to-png': {
        targetMime = 'image/png';
        targetExt = 'png';
        quality = 1;
        break;
      }
      case 'convert-to-webp': {
        targetMime = 'image/webp';
        targetExt = 'webp';
        break;
      }
      case 'compress': {
        const formatChoice = String(params['outputFormat'] ?? 'auto');
        if (formatChoice === 'jpg') {
          targetMime = 'image/jpeg';
          targetExt = 'jpg';
          fillBg = '#ffffff';
        } else if (formatChoice === 'webp' || (formatChoice === 'auto' && srcExt === 'png')) {
          targetMime = 'image/webp';
          targetExt = 'webp';
        } else if (srcExt === 'jpg' || srcExt === 'jpeg') {
          targetMime = 'image/jpeg';
          targetExt = 'jpg';
          fillBg = '#ffffff';
        } else {
          targetMime = 'image/webp';
          targetExt = 'webp';
        }

        const maxDim = Number(params['maxDimension'] ?? 0);
        if (maxDim > 0 && (targetWidth > maxDim || targetHeight > maxDim)) {
          const ratio = Math.min(maxDim / targetWidth, maxDim / targetHeight);
          targetWidth = Math.max(1, Math.round(targetWidth * ratio));
          targetHeight = Math.max(1, Math.round(targetHeight * ratio));
        }
        break;
      }
      case 'resize': {
        applyResizeParams();
        const outFmt = String(params['targetFormat'] ?? 'keep');
        if (outFmt === 'jpg' || (outFmt === 'keep' && (srcExt === 'jpg' || srcExt === 'jpeg'))) {
          targetMime = 'image/jpeg';
          targetExt = 'jpg';
          fillBg = '#ffffff';
        } else if (outFmt === 'webp' || (outFmt === 'keep' && srcExt === 'webp')) {
          targetMime = 'image/webp';
          targetExt = 'webp';
        } else {
          targetMime = 'image/png';
          targetExt = 'png';
        }
        break;
      }
      case 'remove-metadata':
      case 'exif-remover': {
        // Strip JPEG APP1/COM segments without re-encoding when input is JPEG
        const raw = new Uint8Array(await file.arrayBuffer());
        if (raw.length > 4 && raw[0] === 0xff && raw[1] === 0xd8) {
          decoded.cleanup();
          const stripped = this.stripJpegMetadata(raw);
          return {
            blob: new Blob([stripped.buffer as ArrayBuffer], { type: 'image/jpeg' }),
            fileName: file.name,
            mimeType: 'image/jpeg',
            metadata: { losslessExifStrip: true, width: decoded.width, height: decoded.height },
          };
        }
        targetMime = srcExt === 'webp' ? 'image/webp' : srcExt === 'jpg' || srcExt === 'jpeg' ? 'image/jpeg' : 'image/png';
        targetExt = targetMime === 'image/webp' ? 'webp' : targetMime === 'image/jpeg' ? 'jpg' : 'png';
        break;
      }
      case 'image-to-base64': {
        decoded.cleanup();
        const arr = new Uint8Array(await file.arrayBuffer());
        let bin = '';
        arr.forEach((b) => (bin += String.fromCharCode(b)));
        const dataUri = `data:${file.type || 'image/png'};base64,${btoa(bin)}`;
        return {
          blob: new Blob([dataUri], { type: 'text/plain;charset=utf-8' }),
          fileName: replaceFileExtension(file.name, 'base64.txt'),
          mimeType: 'text/plain',
          metadata: { width: decoded.width, height: decoded.height },
        };
      }
      case 'image-dimensions':
      case 'image-metadata':
      case 'exif-viewer': {
        decoded.cleanup();
        const info = {
          archivo: file.name,
          tipo: file.type || srcExt,
          anchoPx: decoded.width,
          altoPx: decoded.height,
          megapixeles: Number(((decoded.width * decoded.height) / 1e6).toFixed(2)),
          relacionAspecto: Number((decoded.width / Math.max(1, decoded.height)).toFixed(3)),
          tamañoBytes: file.size,
        };
        return {
          blob: new Blob([JSON.stringify(info, null, 2)], { type: 'application/json' }),
          fileName: replaceFileExtension(file.name, 'metadata.json'),
          mimeType: 'application/json',
          metadata: { width: decoded.width, height: decoded.height },
        };
      }
      default: {
        // Extended visual filters, transforms, watermarks, borders, crops & conversions
        const resultBlob = await this.applyExtendedCanvasOp(operationId, decoded.source, decoded.width, decoded.height, params, srcExt);
        decoded.cleanup();
        const outExt = operationId.includes('to-jpg') ? 'jpg' : operationId.includes('to-webp') ? 'webp' : operationId.includes('to-ico') ? 'ico' : 'png';
        const outMime = outExt === 'jpg' ? 'image/jpeg' : outExt === 'webp' ? 'image/webp' : outExt === 'ico' ? 'image/x-icon' : 'image/png';
        return {
          blob: resultBlob,
          fileName: replaceFileExtension(file.name, outExt),
          mimeType: outMime,
          metadata: { width: decoded.width, height: decoded.height },
        };
      }
    }

    const blob = await this.encodeCanvas(decoded.source, targetWidth, targetHeight, targetMime, quality, fillBg);
    decoded.cleanup();

    return {
      blob,
      fileName: replaceFileExtension(file.name, targetExt),
      mimeType: targetMime,
      metadata: {
        width: targetWidth,
        height: targetHeight,
        originalWidth: decoded.width,
        originalHeight: decoded.height,
      },
    };
  }

  private async decodeImage(
    file: File
  ): Promise<{ source: CanvasImageSource; width: number; height: number; cleanup: () => void }> {
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      };
    }

    const url = URL.createObjectURL(file);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        resolve({
          source: img,
          width: img.naturalWidth,
          height: img.naturalHeight,
          cleanup: () => URL.revokeObjectURL(url),
        });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(`No se pudo decodificar la imagen "${file.name}".`));
      };
      img.src = url;
    });
  }

  private async encodeCanvas(
    source: CanvasImageSource,
    width: number,
    height: number,
    mimeType: string,
    quality: number,
    fillBg: string | null
  ): Promise<Blob> {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('No se pudo inicializar el contexto 2D de Canvas.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (fillBg) {
      ctx.fillStyle = fillBg;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(source, 0, 0, width, height);

    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error(`El navegador no pudo codificar la imagen como ${mimeType}.`));
            return;
          }
          resolve(blob);
        },
        mimeType,
        mimeType === 'image/png' ? undefined : Math.min(1, Math.max(0.05, quality))
      );
    });
  }

  private stripJpegMetadata(bytes: Uint8Array): Uint8Array {
    const out: number[] = [0xff, 0xd8];
    let i = 2;
    while (i + 1 < bytes.length) {
      if (bytes[i] !== 0xff) {
        for (let k = i; k < bytes.length; k++) out.push(bytes[k]);
        break;
      }
      const marker = bytes[i + 1];
      if (marker === 0xda) {
        // Start of Scan: copy remaining compressed stream verbatim
        for (let k = i; k < bytes.length; k++) out.push(bytes[k]);
        break;
      }
      if (marker === 0xd9) {
        out.push(0xff, 0xd9);
        break;
      }
      if (i + 3 >= bytes.length) break;
      const segLen = (bytes[i + 2] << 8) | bytes[i + 3];
      // Skip APP1 (EXIF/XMP: 0xE1), APP2 (0xE2), APP13 (0xED), COM (0xFE)
      const isMeta = marker === 0xe1 || marker === 0xed || marker === 0xfe;
      if (!isMeta) {
        for (let k = i; k < Math.min(bytes.length, i + 2 + segLen); k++) out.push(bytes[k]);
      }
      i += 2 + segLen;
    }
    return new Uint8Array(out);
  }

  private async applyExtendedCanvasOp(
    operationId: string,
    source: CanvasImageSource,
    width: number,
    height: number,
    params: Readonly<Record<string, unknown>>,
    srcExt: string
  ): Promise<Blob> {
    const canvas = document.createElement('canvas');
    const isRotate90 = operationId === 'image-rotate' && (Number(params['angle'] ?? 90) % 180 !== 0);
    canvas.width = isRotate90 ? height : width;
    canvas.height = isRotate90 ? width : height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D de Canvas no disponible.');

    // Apply CSS filter effects when supported
    const filterMap: Record<string, string> = {
      'grayscale-image': 'grayscale(100%)',
      'sepia-filter': 'sepia(100%)',
      'invert-image': 'invert(100%)',
      'blur-image': `blur(${Number(params['radius'] ?? 6)}px)`,
      'hue-shift': `hue-rotate(${Number(params['degrees'] ?? 90)}deg)`,
      'gamma-correction': `brightness(${Number(params['brightness'] ?? 115)}%) contrast(${Number(params['contrast'] ?? 110)}%)`,
      'image-filters': `contrast(${Number(params['contrast'] ?? 112)}%) saturate(${Number(params['saturate'] ?? 115)}%)`,
      'image-effects': 'contrast(115%) saturate(120%)',
    };
    if (filterMap[operationId]) {
      ctx.filter = filterMap[operationId];
    }

    ctx.save();
    if (operationId === 'circle-crop' || operationId === 'rounded-corners') {
      const r = operationId === 'circle-crop' ? Math.min(width, height) / 2 : Number(params['radius'] ?? 32);
      ctx.beginPath();
      if (operationId === 'circle-crop') {
        ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
      } else {
        ctx.roundRect(0, 0, width, height, r);
      }
      ctx.clip();
    }

    if (operationId === 'image-rotate' || operationId === 'batch-rotate') {
      const angle = (Number(params['angle'] ?? 90) * Math.PI) / 180;
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(angle);
      ctx.drawImage(source, -width / 2, -height / 2, width, height);
    } else if (operationId === 'image-flip') {
      const vertical = params['direction'] === 'vertical';
      ctx.translate(vertical ? 0 : width, vertical ? height : 0);
      ctx.scale(vertical ? 1 : -1, vertical ? -1 : 1);
      ctx.drawImage(source, 0, 0, width, height);
    } else if (operationId === 'image-pixelate' || operationId === 'image-redact') {
      const factor = Math.max(4, Number(params['pixelSize'] ?? 14));
      const sw = Math.max(1, Math.floor(width / factor));
      const sh = Math.max(1, Math.floor(height / factor));
      const tmp = document.createElement('canvas');
      tmp.width = sw;
      tmp.height = sh;
      tmp.getContext('2d')?.drawImage(source, 0, 0, sw, sh);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tmp, 0, 0, sw, sh, 0, 0, width, height);
    } else {
      ctx.drawImage(source, 0, 0, width, height);
    }
    ctx.restore();

    if (operationId === 'image-watermark' || operationId === 'add-text-to-image' || operationId === 'meme-generator' || operationId === 'add-caption') {
      const text = String(params['text'] ?? 'FLUXEN');
      const fontSize = Math.max(18, Math.round(Math.min(width, height) * 0.065));
      ctx.font = `700 ${fontSize}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = operationId === 'image-watermark' ? 'rgba(255,255,255,0.42)' : '#ffffff';
      ctx.strokeStyle = 'rgba(15,23,42,0.75)';
      ctx.lineWidth = Math.max(2, Math.round(fontSize * 0.08));
      const yPos = operationId === 'meme-generator' ? fontSize + 18 : height - fontSize;
      ctx.strokeText(text, canvas.width / 2, yPos);
      ctx.fillText(text, canvas.width / 2, yPos);
    }

    if (operationId === 'image-border') {
      const bw = Number(params['borderWidth'] ?? 16);
      ctx.strokeStyle = String(params['borderColor'] ?? '#ffffff');
      ctx.lineWidth = bw * 2;
      ctx.strokeRect(0, 0, canvas.width, canvas.height);
    }

    const outMime = operationId.includes('to-jpg')
      ? 'image/jpeg'
      : operationId.includes('to-webp')
        ? 'image/webp'
        : srcExt === 'jpg' || srcExt === 'jpeg'
          ? 'image/jpeg'
          : 'image/png';
    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('No se pudo codificar la imagen resultante.'))),
        outMime,
        outMime === 'image/png' ? undefined : Number(params['quality'] ?? 90) / 100
      );
    });
  }
}
