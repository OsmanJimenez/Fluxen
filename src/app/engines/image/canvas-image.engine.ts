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
      default:
        throw new Error(`Operación de imagen no soportada: ${operationId}`);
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
}
