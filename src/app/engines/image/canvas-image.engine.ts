import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { getFileExtension, replaceFileExtension } from '../../core/utilities/file-magic';
import {
  PIXEL_EFFECT_IDS,
  applyPixelEffect,
  encodeIcoFromPng,
  extractDominantColors,
  imageToAscii,
  stripJpegMetadata,
} from './pixel-processors';

const MULTI_COMBINE_OPS = new Set([
  'image-combine',
  'screenshot-stitch-vertical',
  'screenshot-stitch-horizontal',
  'contact-sheet',
  'sprite-sheet-generator',
]);

const MOCKUP_OPS = new Set([
  'browser-mockup',
  'macos-window-frame',
  'windows-window-frame',
  'phone-mockup',
  'laptop-mockup',
]);

export class CanvasImageEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;

    // Generator-style image tools that can run without input files
    if (operationId === 'placeholder-image' || operationId === 'text-favicon') {
      const out = await this.generateSyntheticImage(operationId, params);
      return { outputs: [out], summary: { Archivo: out.fileName, TamañoBytes: out.blob.size } };
    }

    if (files.length === 0) {
      throw new Error('Selecciona al menos una imagen para procesar.');
    }

    // Multi-image combine / stitch / contact-sheet / sprite-sheet
    if (MULTI_COMBINE_OPS.has(operationId)) {
      const out = await this.combineImages(operationId, files, params, onProgress);
      return {
        outputs: [out],
        summary: { 'Imágenes combinadas': files.length, Dimensiones: `${out.metadata?.['width']}×${out.metadata?.['height']}` },
      };
    }

    // Image split into rows x cols tiles
    if (operationId === 'image-split') {
      const tiles = await this.splitImage(files[0], params);
      return { outputs: tiles, summary: { Fragmentos: tiles.length } };
    }

    const outputs: EngineOutputFile[] = [];
    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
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
    const srcExt = getFileExtension(file.name);

    // Lossless JPEG EXIF/GPS strip without re-encoding
    if (operationId === 'remove-metadata' || operationId === 'exif-remover') {
      const raw = new Uint8Array(await file.arrayBuffer());
      if (raw.length > 4 && raw[0] === 0xff && raw[1] === 0xd8) {
        const stripped = stripJpegMetadata(raw);
        return {
          blob: new Blob([stripped.buffer as ArrayBuffer], { type: 'image/jpeg' }),
          fileName: file.name,
          mimeType: 'image/jpeg',
          metadata: { losslessExifStrip: true },
        };
      }
      const decoded = await this.decodeImage(file);
      const mime = srcExt === 'webp' ? 'image/webp' : 'image/png';
      const blob = await this.encodeCanvas(decoded.source, decoded.width, decoded.height, mime, 0.95, null);
      decoded.cleanup();
      return { blob, fileName: file.name, mimeType: mime, metadata: { width: decoded.width, height: decoded.height } };
    }

    if (operationId === 'image-to-base64') {
      const arr = new Uint8Array(await file.arrayBuffer());
      let bin = '';
      arr.forEach((b) => (bin += String.fromCharCode(b)));
      const dataUri = `data:${file.type || 'image/png'};base64,${btoa(bin)}`;
      return {
        blob: new Blob([dataUri], { type: 'text/plain;charset=utf-8' }),
        fileName: replaceFileExtension(file.name, 'base64.txt'),
        mimeType: 'text/plain',
      };
    }

    const decoded = await this.decodeImage(file);
    try {
      if (operationId === 'image-dimensions' || operationId === 'image-metadata' || operationId === 'exif-viewer') {
        const info = {
          archivo: file.name,
          formato: file.type || srcExt,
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

      if (operationId === 'color-extractor' || operationId === 'image-palette') {
        const { data } = this.readPixels(decoded.source, Math.min(256, decoded.width), Math.min(256, decoded.height));
        const colors = extractDominantColors(data, Number(params['count'] ?? 6));
        return {
          blob: new Blob([JSON.stringify(colors, null, 2)], { type: 'application/json' }),
          fileName: replaceFileExtension(file.name, 'palette.json'),
          mimeType: 'application/json',
        };
      }

      if (operationId === 'image-to-ascii') {
        const w = Math.min(160, decoded.width);
        const h = Math.max(1, Math.round((decoded.height * w) / decoded.width));
        const { data } = this.readPixels(decoded.source, w, h);
        const ascii = imageToAscii(data, w, h, Number(params['columns'] ?? 72));
        return {
          blob: new Blob([ascii], { type: 'text/plain;charset=utf-8' }),
          fileName: replaceFileExtension(file.name, 'ascii.txt'),
          mimeType: 'text/plain',
        };
      }

      if (operationId === 'image-to-ico' || operationId === 'favicon-generator' || operationId === 'app-icon-generator') {
        const size = Math.min(256, Math.max(16, Number(params['size'] ?? 64)));
        const pngBlob = await this.encodeCanvas(decoded.source, size, size, 'image/png', 1, null);
        const icoBytes = encodeIcoFromPng(new Uint8Array(await pngBlob.arrayBuffer()), size, size);
        return {
          blob: new Blob([icoBytes.buffer as ArrayBuffer], { type: 'image/x-icon' }),
          fileName: replaceFileExtension(file.name, 'ico'),
          mimeType: 'image/x-icon',
          metadata: { width: size, height: size },
        };
      }

      // Real pixel-level filters & background/chroma/signature effects
      if (PIXEL_EFFECT_IDS.has(operationId)) {
        const canvas = document.createElement('canvas');
        canvas.width = decoded.width;
        canvas.height = decoded.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Contexto 2D de Canvas no disponible.');
        ctx.drawImage(decoded.source, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const transformed = applyPixelEffect(imgData.data, canvas.width, canvas.height, operationId, params);
        ctx.putImageData(new ImageData(new Uint8ClampedArray(transformed), canvas.width, canvas.height), 0, 0);
        const blob = await this.canvasToBlob(canvas, 'image/png', 1);
        return {
          blob,
          fileName: replaceFileExtension(file.name, 'png'),
          mimeType: 'image/png',
          metadata: { width: canvas.width, height: canvas.height },
        };
      }

      // Real geometric crop
      if (operationId === 'image-crop' || operationId === 'batch-crop') {
        const xPct = Math.max(0, Math.min(90, Number(params['cropX'] ?? 10))) / 100;
        const yPct = Math.max(0, Math.min(90, Number(params['cropY'] ?? 10))) / 100;
        const wPct = Math.max(10, Math.min(100 - xPct * 100, Number(params['cropWidth'] ?? 80))) / 100;
        const hPct = Math.max(10, Math.min(100 - yPct * 100, Number(params['cropHeight'] ?? 80))) / 100;
        const sx = Math.round(decoded.width * xPct);
        const sy = Math.round(decoded.height * yPct);
        const sw = Math.max(1, Math.round(decoded.width * wPct));
        const sh = Math.max(1, Math.round(decoded.height * hPct));
        const canvas = document.createElement('canvas');
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(decoded.source, sx, sy, sw, sh, 0, 0, sw, sh);
        const blob = await this.canvasToBlob(canvas, 'image/png', 1);
        return { blob, fileName: replaceFileExtension(file.name, 'png'), mimeType: 'image/png', metadata: { width: sw, height: sh } };
      }

      // Real rotate / flip / circle-crop / rounded-corners / border / watermark / mockup
      if (
        operationId === 'image-rotate' ||
        operationId === 'batch-rotate' ||
        operationId === 'image-flip' ||
        operationId === 'image-transform' ||
        operationId === 'circle-crop' ||
        operationId === 'rounded-corners' ||
        operationId === 'image-border' ||
        operationId === 'image-watermark' ||
        operationId === 'add-text-to-image' ||
        operationId === 'meme-generator' ||
        operationId === 'add-caption' ||
        MOCKUP_OPS.has(operationId)
      ) {
        return await this.applyGeometricOrOverlayOp(operationId, decoded.source, decoded.width, decoded.height, file.name, params);
      }

      // Explicit format conversions, compression & resize
      return await this.applyConvertCompressResize(operationId, decoded.source, decoded.width, decoded.height, file.name, srcExt, params);
    } finally {
      decoded.cleanup();
    }
  }

  private async applyConvertCompressResize(
    operationId: string,
    source: CanvasImageSource,
    width: number,
    height: number,
    fileName: string,
    srcExt: string,
    params: Readonly<Record<string, unknown>>
  ): Promise<EngineOutputFile> {
    let targetWidth = width;
    let targetHeight = height;
    let targetMime = 'image/png';
    let targetExt = 'png';
    let quality = Number(params['quality'] ?? 85) / 100;
    let fillBg: string | null = null;

    const applyResize = () => {
      const reqW = Number(params['width'] ?? 0);
      const reqH = Number(params['height'] ?? 0);
      const scalePct = Number(params['scalePercent'] ?? 100);
      const keepAspect = params['keepAspectRatio'] !== false;
      if (reqW > 0 || reqH > 0) {
        if (reqW > 0 && reqH > 0) {
          if (keepAspect) {
            const r = Math.min(reqW / width, reqH / height);
            targetWidth = Math.max(1, Math.round(width * r));
            targetHeight = Math.max(1, Math.round(height * r));
          } else {
            targetWidth = reqW;
            targetHeight = reqH;
          }
        } else if (reqW > 0) {
          targetWidth = reqW;
          targetHeight = keepAspect ? Math.max(1, Math.round((height * reqW) / width)) : height;
        } else {
          targetHeight = reqH;
          targetWidth = keepAspect ? Math.max(1, Math.round((width * reqH) / height)) : width;
        }
      } else if (Number.isFinite(scalePct) && scalePct > 0 && scalePct !== 100) {
        targetWidth = Math.max(1, Math.round((width * scalePct) / 100));
        targetHeight = Math.max(1, Math.round((height * scalePct) / 100));
      }
    };

    switch (operationId) {
      case 'convert-universal':
      case 'batch-convert':
      case 'batch-images':
      case 'photo-editor':
      case 'screenshot-studio':
      case 'image-viewer':
      case 'image-compare': {
        const target = String(params['targetFormat'] ?? 'webp');
        if (target === 'jpg') { targetMime = 'image/jpeg'; targetExt = 'jpg'; fillBg = String(params['backgroundColor'] ?? '#ffffff'); }
        else if (target === 'png') { targetMime = 'image/png'; targetExt = 'png'; quality = 1; }
        else { targetMime = 'image/webp'; targetExt = 'webp'; }
        applyResize();
        break;
      }
      case 'convert-to-jpg':
      case 'png-to-jpg':
      case 'webp-to-jpg':
      case 'avif-to-jpg':
        targetMime = 'image/jpeg';
        targetExt = 'jpg';
        fillBg = String(params['backgroundColor'] ?? '#ffffff');
        break;
      case 'convert-to-png':
      case 'jpg-to-png':
      case 'webp-to-png':
      case 'avif-to-png':
      case 'bmp-to-png':
      case 'gif-to-png':
      case 'svg-to-png':
        targetMime = 'image/png';
        targetExt = 'png';
        quality = 1;
        break;
      case 'convert-to-webp':
      case 'jpg-to-webp':
      case 'png-to-webp':
        targetMime = 'image/webp';
        targetExt = 'webp';
        break;
      case 'compress':
      case 'batch-compress':
      case 'image-optimizer': {
        const outFmt = String(params['outputFormat'] ?? 'auto');
        if (outFmt === 'jpg' || (outFmt === 'auto' && (srcExt === 'jpg' || srcExt === 'jpeg'))) {
          targetMime = 'image/jpeg'; targetExt = 'jpg'; fillBg = '#ffffff';
        } else {
          targetMime = 'image/webp'; targetExt = 'webp';
        }
        const maxDim = Number(params['maxDimension'] ?? 0);
        if (maxDim > 0 && Math.max(width, height) > maxDim) {
          const r = maxDim / Math.max(width, height);
          targetWidth = Math.max(1, Math.round(width * r));
          targetHeight = Math.max(1, Math.round(height * r));
        }
        break;
      }
      case 'resize':
      case 'batch-resize': {
        applyResize();
        const tf = String(params['targetFormat'] ?? 'keep');
        if (tf === 'jpg' || (tf === 'keep' && (srcExt === 'jpg' || srcExt === 'jpeg'))) {
          targetMime = 'image/jpeg'; targetExt = 'jpg'; fillBg = '#ffffff';
        } else if (tf === 'webp' || (tf === 'keep' && srcExt === 'webp')) {
          targetMime = 'image/webp'; targetExt = 'webp';
        } else {
          targetMime = 'image/png'; targetExt = 'png'; quality = 1;
        }
        break;
      }
      default:
        throw new Error(`Operación de imagen no soportada: ${operationId}`);
    }

    const blob = await this.encodeCanvas(source, targetWidth, targetHeight, targetMime, quality, fillBg);
    return {
      blob,
      fileName: replaceFileExtension(fileName, targetExt),
      mimeType: targetMime,
      metadata: { width: targetWidth, height: targetHeight, originalWidth: width, originalHeight: height },
    };
  }

  private async applyGeometricOrOverlayOp(
    operationId: string,
    source: CanvasImageSource,
    width: number,
    height: number,
    fileName: string,
    params: Readonly<Record<string, unknown>>
  ): Promise<EngineOutputFile> {
    const canvas = document.createElement('canvas');
    const angleDeg = Number(params['angle'] ?? 90);
    const isRot90 = (operationId === 'image-rotate' || operationId === 'batch-rotate') && Math.abs(angleDeg) % 180 === 90;
    const isMockup = MOCKUP_OPS.has(operationId);
    const pad = isMockup ? 36 : operationId === 'image-border' ? Number(params['borderWidth'] ?? 20) : 0;
    const topBar = isMockup ? 38 : 0;

    canvas.width = (isRot90 ? height : width) + pad * 2;
    canvas.height = (isRot90 ? width : height) + pad * 2 + topBar;
    const ctx = canvas.getContext('2d')!;

    if (isMockup) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(pad, pad, width, height + topBar, 14);
      ctx.fill();
      ['#ef4444', '#f59e0b', '#22c55e'].forEach((c, idx) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(pad + 20 + idx * 18, pad + 19, 6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.drawImage(source, pad, pad + topBar, width, height);
    } else {
      ctx.save();
      if (operationId === 'image-border') {
        ctx.fillStyle = String(params['borderColor'] ?? '#ffffff');
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(source, pad, pad, width, height);
      } else if (operationId === 'circle-crop' || operationId === 'rounded-corners') {
        const r = operationId === 'circle-crop' ? Math.min(width, height) / 2 : Number(params['radius'] ?? 32);
        ctx.beginPath();
        if (operationId === 'circle-crop') ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);
        else ctx.roundRect(0, 0, width, height, r);
        ctx.clip();
        ctx.drawImage(source, 0, 0, width, height);
      } else if (operationId === 'image-rotate' || operationId === 'batch-rotate') {
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((angleDeg * Math.PI) / 180);
        ctx.drawImage(source, -width / 2, -height / 2, width, height);
      } else if (operationId === 'image-flip' || operationId === 'image-transform') {
        const vertical = params['direction'] === 'vertical';
        ctx.translate(vertical ? 0 : width, vertical ? height : 0);
        ctx.scale(vertical ? 1 : -1, vertical ? -1 : 1);
        ctx.drawImage(source, 0, 0, width, height);
      } else {
        ctx.drawImage(source, 0, 0, width, height);
      }
      ctx.restore();

      if (operationId === 'image-watermark' || operationId === 'add-text-to-image' || operationId === 'meme-generator' || operationId === 'add-caption') {
        const text = String(params['text'] ?? 'FLUXEN');
        const fontSize = Math.max(18, Math.round(Math.min(width, height) * 0.065));
        ctx.font = `700 ${fontSize}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = operationId === 'image-watermark' ? `rgba(255,255,255,${Number(params['opacity'] ?? 45) / 100})` : '#ffffff';
        ctx.strokeStyle = 'rgba(15,23,42,0.8)';
        ctx.lineWidth = Math.max(2, Math.round(fontSize * 0.08));
        const yPos = operationId === 'meme-generator' ? fontSize + 18 : height - fontSize;
        ctx.strokeText(text, canvas.width / 2, yPos);
        ctx.fillText(text, canvas.width / 2, yPos);
      }
    }

    const blob = await this.canvasToBlob(canvas, 'image/png', 1);
    return {
      blob,
      fileName: replaceFileExtension(fileName, 'png'),
      mimeType: 'image/png',
      metadata: { width: canvas.width, height: canvas.height },
    };
  }

  private async combineImages(
    operationId: string,
    files: readonly File[],
    params: Readonly<Record<string, unknown>>,
    onProgress: EngineExecutionContext['onProgress']
  ): Promise<EngineOutputFile> {
    const decodedList = await Promise.all(files.map((f) => this.decodeImage(f)));
    try {
      const gap = Number(params['gap'] ?? 0);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      if (operationId === 'screenshot-stitch-horizontal') {
        canvas.width = decodedList.reduce((s, d) => s + d.width, 0) + gap * (decodedList.length - 1);
        canvas.height = Math.max(...decodedList.map((d) => d.height));
        let x = 0;
        for (const d of decodedList) { ctx.drawImage(d.source, x, 0); x += d.width + gap; }
      } else if (operationId === 'contact-sheet' || operationId === 'sprite-sheet-generator') {
        const cols = Math.max(1, Number(params['columns'] ?? Math.ceil(Math.sqrt(decodedList.length))));
        const cellW = Math.max(...decodedList.map((d) => d.width));
        const cellH = Math.max(...decodedList.map((d) => d.height));
        const rows = Math.ceil(decodedList.length / cols);
        canvas.width = cols * cellW + (cols - 1) * gap;
        canvas.height = rows * cellH + (rows - 1) * gap;
        decodedList.forEach((d, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          ctx.drawImage(d.source, col * (cellW + gap), row * (cellH + gap));
        });
      } else {
        canvas.width = Math.max(...decodedList.map((d) => d.width));
        canvas.height = decodedList.reduce((s, d) => s + d.height, 0) + gap * (decodedList.length - 1);
        let y = 0;
        for (const d of decodedList) { ctx.drawImage(d.source, 0, y); y += d.height + gap; }
      }
      onProgress({ mode: 'determinate', percent: 100, stage: 'Imágenes combinadas' });
      const blob = await this.canvasToBlob(canvas, 'image/png', 1);
      return { blob, fileName: `${operationId}.png`, mimeType: 'image/png', metadata: { width: canvas.width, height: canvas.height } };
    } finally {
      decodedList.forEach((d) => d.cleanup());
    }
  }

  private async splitImage(file: File, params: Readonly<Record<string, unknown>>): Promise<EngineOutputFile[]> {
    const decoded = await this.decodeImage(file);
    try {
      const rows = Math.max(1, Math.min(8, Number(params['rows'] ?? 2)));
      const cols = Math.max(1, Math.min(8, Number(params['columns'] ?? 2)));
      const tw = Math.max(1, Math.floor(decoded.width / cols));
      const th = Math.max(1, Math.floor(decoded.height / rows));
      const out: EngineOutputFile[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const canvas = document.createElement('canvas');
          canvas.width = tw;
          canvas.height = th;
          canvas.getContext('2d')!.drawImage(decoded.source, c * tw, r * th, tw, th, 0, 0, tw, th);
          const blob = await this.canvasToBlob(canvas, 'image/png', 1);
          out.push({ blob, fileName: `tile-${r + 1}x${c + 1}.png`, mimeType: 'image/png', metadata: { width: tw, height: th } });
        }
      }
      return out;
    } finally {
      decoded.cleanup();
    }
  }

  private async generateSyntheticImage(operationId: string, params: Readonly<Record<string, unknown>>): Promise<EngineOutputFile> {
    const w = operationId === 'text-favicon' ? 128 : Number(params['width'] ?? 800);
    const h = operationId === 'text-favicon' ? 128 : Number(params['height'] ?? 450);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = String(params['backgroundColor'] ?? '#2563eb');
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(Math.min(w, h) * (operationId === 'text-favicon' ? 0.55 : 0.12))}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(params['text'] ?? (operationId === 'text-favicon' ? 'F' : `${w} × ${h}`)), w / 2, h / 2);
    const blob = await this.canvasToBlob(canvas, 'image/png', 1);
    return { blob, fileName: `${operationId}.png`, mimeType: 'image/png', metadata: { width: w, height: h } };
  }

  private readPixels(source: CanvasImageSource, width: number, height: number): ImageData {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(source, 0, 0, width, height);
    return ctx.getImageData(0, 0, width, height);
  }

  private async decodeImage(file: File): Promise<{ source: CanvasImageSource; width: number; height: number; cleanup: () => void }> {
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file);
      return { source: bitmap, width: bitmap.width, height: bitmap.height, cleanup: () => bitmap.close() };
    }
    const url = URL.createObjectURL(file);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ source: img, width: img.naturalWidth, height: img.naturalHeight, cleanup: () => URL.revokeObjectURL(url) });
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(`No se pudo decodificar la imagen "${file.name}".`)); };
      img.src = url;
    });
  }

  private async encodeCanvas(source: CanvasImageSource, width: number, height: number, mimeType: string, quality: number, fillBg: string | null): Promise<Blob> {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (fillBg) { ctx.fillStyle = fillBg; ctx.fillRect(0, 0, width, height); }
    ctx.drawImage(source, 0, 0, width, height);
    return this.canvasToBlob(canvas, mimeType, quality);
  }

  private canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob> {
    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error(`No se pudo codificar la imagen como ${mimeType}.`))),
        mimeType,
        mimeType === 'image/png' ? undefined : Math.min(1, Math.max(0.05, quality))
      );
    });
  }
}
