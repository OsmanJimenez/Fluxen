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

export type MediaContainerTarget = 'mp4' | 'webm' | 'wav' | 'ogg' | 'm4a';

export interface VideoTranscodeOptions {
  readonly target: MediaContainerTarget;
  readonly muteAudio?: boolean;
  readonly audioOnly?: boolean;
  readonly width?: number;
  readonly height?: number;
  readonly rotate?: 0 | 90 | 180 | 270;
  readonly trimStart?: number;
  readonly trimEnd?: number;
  readonly videoBitrate?: number;
  readonly crop?: { left: number; top: number; width: number; height: number };
}

function resolveOutputFormat(target: MediaContainerTarget): {
  format: OutputFormat;
  ext: string;
  mime: string;
} {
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

export async function runMediabunnyConversion(
  file: File,
  options: VideoTranscodeOptions,
  onProgress?: (percent: number) => void,
): Promise<{ blob: Blob; ext: string; mime: string }> {
  const { format, ext, mime } = resolveOutputFormat(options.target);
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  const target = new BufferTarget();
  const output = new Output({ format, target });

  try {
    const trim =
      options.trimStart !== undefined || options.trimEnd !== undefined
        ? {
            start: Math.max(0, options.trimStart ?? 0),
            end: options.trimEnd !== undefined && options.trimEnd > 0 ? options.trimEnd : undefined,
          }
        : undefined;

    const conversion = await Conversion.init({
      input,
      output,
      trim,
      video: options.audioOnly
        ? { discard: true }
        : {
            width: options.width,
            height: options.height,
            rotate: options.rotate,
            crop: options.crop,
            bitrate: options.videoBitrate,
          },
      audio: options.muteAudio ? { discard: true } : undefined,
    });

    if (!conversion.isValid) {
      const reasons = conversion.discardedTracks.map((t) => t.reason).join(', ');
      throw new Error(`El navegador o códec no soporta esta conversión (${reasons || 'pistas descartadas'}).`);
    }

    if (onProgress) {
      conversion.onProgress = (p) => onProgress(Math.round(p * 100));
    }

    await conversion.execute();
    const buf = target.buffer;
    if (!buf) throw new Error('Mediabunny no generó un buffer de salida.');
    return { blob: new Blob([buf], { type: mime }), ext, mime };
  } finally {
    input.dispose();
  }
}

export interface MediaInspectionMetadata {
  readonly fileName: string;
  readonly byteSize: number;
  readonly durationSeconds: number;
  readonly formatName: string;
  readonly videoCodec: string | null;
  readonly width: number | null;
  readonly height: number | null;
  readonly rotation: number | null;
  readonly audioCodec: string | null;
  readonly sampleRate: number | null;
  readonly channels: number | null;
}

export async function inspectMediaWithMediabunny(file: File): Promise<MediaInspectionMetadata> {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const format = await input.getFormat();
    const duration = await input.computeDuration().catch(() => 0);
    const vTrack = await input.getPrimaryVideoTrack();
    const aTrack = await input.getPrimaryAudioTrack();

    return {
      fileName: file.name,
      byteSize: file.size,
      durationSeconds: Math.round(duration * 100) / 100,
      formatName: format.name,
      videoCodec: vTrack?.codec ?? null,
      width: vTrack?.displayWidth ?? null,
      height: vTrack?.displayHeight ?? null,
      rotation: vTrack?.rotation ?? null,
      audioCodec: aTrack?.codec ?? null,
      sampleRate: aTrack?.sampleRate ?? null,
      channels: aTrack?.numberOfChannels ?? null,
    };
  } finally {
    input.dispose();
  }
}
