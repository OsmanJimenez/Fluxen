import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  Conversion,
  Input,
  Mp4OutputFormat,
  OggOutputFormat,
  Output,
  OutputFormat,
  WavOutputFormat,
  WebMOutputFormat,
} from 'mediabunny';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { replaceFileExtension } from '../../core/utilities/file-magic';

function encodeAudioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const length = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = length * blockAlign;
  const out = new ArrayBuffer(44 + dataSize);
  const view = new DataView(out);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i] ?? 0));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([out], { type: 'audio/wav' });
}

function buildOutputFormat(target: string): { format: OutputFormat; ext: string; mime: string } {
  switch (target) {
    case 'webm':
      return { format: new WebMOutputFormat(), ext: 'webm', mime: 'video/webm' };
    case 'wav':
      return { format: new WavOutputFormat(), ext: 'wav', mime: 'audio/wav' };
    case 'ogg':
      return { format: new OggOutputFormat(), ext: 'ogg', mime: 'audio/ogg' };
    case 'm4a':
      return { format: new Mp4OutputFormat({ fastStart: 'in-memory' }), ext: 'm4a', mime: 'audio/mp4' };
    default:
      return { format: new Mp4OutputFormat({ fastStart: 'in-memory' }), ext: 'mp4', mime: 'video/mp4' };
  }
}

export class MediabunnyEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const outputs: EngineOutputFile[] = [];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round((i / files.length) * 100),
        stage: `Procesando ${file.name} (${i + 1}/${files.length})...`,
      });

      const out = await this.processSingle(operationId, file, params, signal, (p) => {
        const overall = Math.round(((i + p) / files.length) * 100);
        onProgress({
          mode: 'determinate',
          percent: Math.min(99, overall),
          stage: `Codificando ${file.name}: ${Math.round(p * 100)}%`,
        });
      });

      outputs.push(out);
    }

    onProgress({ mode: 'determinate', percent: 100, stage: 'Procesamiento multimedia completado' });

    return {
      outputs,
      summary: {
        'Archivos multimedia generados': outputs.length,
        'Motor': 'Mediabunny + WebCodecs',
      },
    };
  }

  private async processSingle(
    operationId: string,
    file: File,
    params: Readonly<Record<string, unknown>>,
    signal: AbortSignal,
    onFileProgress: (ratio: number) => void
  ): Promise<EngineOutputFile> {
    const targetFormat =
      operationId === 'video-compress' ||
      operationId === 'mute-video' ||
      operationId === 'video-resize' ||
      operationId === 'video-rotate' ||
      operationId === 'video-trim'
        ? 'mp4'
        : String(params['targetFormat'] ?? (operationId === 'video-convert' ? 'mp4' : 'wav'));

    // Fallback to native Web Audio API for WAV conversion if WebCodecs is unavailable
    if (
      (operationId === 'audio-convert' || operationId === 'extract-audio') &&
      targetFormat === 'wav' &&
      typeof (globalThis as Record<string, unknown>)['AudioDecoder'] !== 'function'
    ) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        try {
          const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
          onFileProgress(1);
          return {
            blob: encodeAudioBufferToWav(decoded),
            fileName: replaceFileExtension(file.name, 'wav'),
            mimeType: 'audio/wav',
            metadata: { sampleRate: decoded.sampleRate, channels: decoded.numberOfChannels },
          };
        } finally {
          await ctx.close();
        }
      }
    }

    const { format, ext, mime } = buildOutputFormat(targetFormat);
    const input = new Input({
      source: new BlobSource(file),
      formats: ALL_FORMATS,
    });
    const target = new BufferTarget();
    const output = new Output({ format, target });

    try {
      const conversionOptions: Parameters<typeof Conversion.init>[0] = {
        input,
        output,
      };

      if (operationId === 'video-inspector') {
        const duration = await input.computeDuration();
        const tracks = await input.getTracks();
        const info = {
          archivo: file.name,
          tamañoBytes: file.size,
          duracionSeg: Number(duration.toFixed(2)),
          pistas: tracks.map((tr) => ({ id: tr.id, tipo: tr.type, codec: tr.codec })),
        };
        onFileProgress(1);
        return {
          blob: new Blob([JSON.stringify(info, null, 2)], { type: 'application/json' }),
          fileName: replaceFileExtension(file.name, 'video-info.json'),
          mimeType: 'application/json',
        };
      }

      if (operationId === 'video-convert') {
        if (params['discardAudio'] === true) {
          conversionOptions.audio = { discard: true };
        }
      } else if (operationId === 'mute-video') {
        conversionOptions.audio = { discard: true };
      } else if (operationId === 'video-compress') {
        const maxHeight = Number.parseInt(String(params['maxHeight'] ?? '720'), 10);
        const bitrateMbps = Number(params['bitrateMbps'] ?? 2);
        conversionOptions.video = {
          height: maxHeight,
          fit: 'contain',
          bitrate: Math.round(bitrateMbps * 1_000_000),
        };
      } else if (operationId === 'video-resize') {
        const maxHeight = Number.parseInt(String(params['height'] ?? '720'), 10);
        conversionOptions.video = { height: maxHeight, fit: 'contain' };
      } else if (operationId === 'video-rotate') {
        const raw = Number(params['angle'] ?? 90);
        const rotate: 0 | 90 | 180 | 270 = raw === 180 ? 180 : raw === 270 ? 270 : raw === 0 ? 0 : 90;
        conversionOptions.video = { rotate };
      } else if (operationId === 'video-trim') {
        const start = Math.max(0, Number(params['startSeconds'] ?? 0));
        const end = Number(params['endSeconds'] ?? 10);
        conversionOptions.trim = { start, end: end > start ? end : start + 5 };
      } else if (operationId === 'extract-audio' || operationId === 'audio-convert') {
        conversionOptions.video = { discard: true };
      } else {
        throw new Error(`Operación de video no soportada por Mediabunny: ${operationId}`);
      }

      const conversion = await Conversion.init(conversionOptions);
      if (!conversion.isValid) {
        const reasons = conversion.discardedTracks.map((d) => d.reason).join(', ');
        throw new Error(
          `No se pudo configurar la conversión para "${file.name}". Motivos reportados por el navegador: ${reasons || 'códec no soportado'}.`
        );
      }

      conversion.onProgress = (progress: number) => {
        onFileProgress(progress);
      };

      const abortHandler = () => {
        void conversion.cancel();
      };
      signal.addEventListener('abort', abortHandler, { once: true });

      try {
        await conversion.execute();
      } finally {
        signal.removeEventListener('abort', abortHandler);
      }

      if (signal.aborted) {
        throw new DOMException('Operación cancelada.', 'AbortError');
      }

      if (!target.buffer) {
        throw new Error('El motor multimedia no produjo datos de salida.');
      }

      return {
        blob: new Blob([target.buffer], { type: mime }),
        fileName: replaceFileExtension(file.name, ext),
        mimeType: mime,
      };
    } finally {
      input.dispose();
    }
  }
}

