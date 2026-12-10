import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

function encodeWav(channels: Float32Array[], sampleRate: number): Blob {
  const numChannels = channels.length;
  const numSamples = channels[0].length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numSamples * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

export class WebAudioEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (context.files.length === 0) {
      throw new Error('Selecciona al menos un archivo de audio.');
    }
    if (typeof AudioContext === 'undefined') {
      throw new Error('Tu navegador no soporta Web Audio API.');
    }

    context.onProgress({ mode: 'indeterminate', stage: 'Decodificando audio localmente...' });
    const ctx = new AudioContext();
    try {
      const arr = await context.files[0].arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr.slice(0));
      const sr = decoded.sampleRate;
      const baseName = context.files[0].name.replace(/\.[^.]+$/, '');

      let channels: Float32Array[] = [];
      for (let c = 0; c < decoded.numberOfChannels; c++) {
        channels.push(new Float32Array(decoded.getChannelData(c)));
      }

      if (operationId === 'audio-inspector' || operationId === 'audio-waveform' || operationId === 'audio-spectrogram') {
        const info = {
          Archivo: context.files[0].name,
          DuraciónSeg: Number(decoded.duration.toFixed(2)),
          FrecuenciaHz: sr,
          Canales: decoded.numberOfChannels,
          Muestras: decoded.length,
        };
        return {
          outputs: [
            {
              blob: new Blob([JSON.stringify(info, null, 2)], { type: 'application/json' }),
              fileName: `${baseName}-audio-info.json`,
              mimeType: 'application/json',
            },
          ],
          summary: info,
          report: info,
        };
      }

      if (operationId === 'stereo-to-mono' && channels.length > 1) {
        const mono = new Float32Array(decoded.length);
        for (let i = 0; i < decoded.length; i++) {
          let sum = 0;
          for (const ch of channels) sum += ch[i];
          mono[i] = sum / channels.length;
        }
        channels = [mono];
      } else if (operationId === 'reverse-audio') {
        for (const ch of channels) ch.reverse();
      } else if (operationId === 'normalize-audio') {
        let peak = 0;
        for (const ch of channels) {
          for (let i = 0; i < ch.length; i++) peak = Math.max(peak, Math.abs(ch[i]));
        }
        const gain = peak > 0 ? 0.98 / peak : 1;
        for (const ch of channels) {
          for (let i = 0; i < ch.length; i++) ch[i] *= gain;
        }
      } else if (operationId === 'audio-volume') {
        const gain = Number(context.params['gain'] ?? 150) / 100;
        for (const ch of channels) {
          for (let i = 0; i < ch.length; i++) ch[i] = Math.max(-1, Math.min(1, ch[i] * gain));
        }
      } else if (operationId === 'audio-fade') {
        const fadeSec = Number(context.params['fadeSeconds'] ?? 2);
        const fadeSamples = Math.min(Math.floor(fadeSec * sr), Math.floor(decoded.length / 2));
        for (const ch of channels) {
          for (let i = 0; i < fadeSamples; i++) {
            const f = i / Math.max(1, fadeSamples);
            ch[i] *= f;
            ch[ch.length - 1 - i] *= f;
          }
        }
      } else if (operationId === 'audio-trimmer') {
        const startSec = Math.max(0, Number(context.params['startSeconds'] ?? 0));
        const endSec = Number(context.params['endSeconds'] ?? decoded.duration);
        const startIdx = Math.min(decoded.length, Math.floor(startSec * sr));
        const endIdx = Math.min(decoded.length, Math.max(startIdx + 1, Math.floor(endSec * sr)));
        channels = channels.map((ch) => ch.slice(startIdx, endIdx));
      } else if (operationId === 'audio-speed' || operationId === 'audio-tempo' || operationId === 'audio-pitch') {
        const rate = Math.max(0.5, Math.min(2.5, Number(context.params['rate'] ?? 1.25)));
        channels = channels.map((ch) => {
          const newLen = Math.max(1, Math.floor(ch.length / rate));
          const resampled = new Float32Array(newLen);
          for (let i = 0; i < newLen; i++) {
            const srcPos = i * rate;
            const i0 = Math.floor(srcPos);
            const i1 = Math.min(ch.length - 1, i0 + 1);
            const frac = srcPos - i0;
            resampled[i] = ch[i0] * (1 - frac) + ch[i1] * frac;
          }
          return resampled;
        });
      } else if (operationId === 'audio-joiner' && context.files.length > 1) {
        const extraBuffers = await Promise.all(
          context.files.slice(1).map(async (f) => ctx.decodeAudioData((await f.arrayBuffer()).slice(0)))
        );
        const totalLen = decoded.length + extraBuffers.reduce((s, b) => s + b.length, 0);
        const joined = new Float32Array(totalLen);
        joined.set(channels[0], 0);
        let offset = decoded.length;
        for (const b of extraBuffers) {
          joined.set(b.getChannelData(0), offset);
          offset += b.length;
        }
        channels = [joined];
      } else if (operationId === 'remove-silence') {
        const threshold = Number(context.params['threshold'] ?? 0.015);
        const keepIdx: number[] = [];
        for (let i = 0; i < decoded.length; i++) {
          let maxAbs = 0;
          for (const ch of channels) maxAbs = Math.max(maxAbs, Math.abs(ch[i]));
          if (maxAbs >= threshold) keepIdx.push(i);
        }
        if (keepIdx.length > 0) {
          channels = channels.map((ch) => {
            const out = new Float32Array(keepIdx.length);
            for (let i = 0; i < keepIdx.length; i++) out[i] = ch[keepIdx[i]];
            return out;
          });
        }
      }

      context.onProgress({ mode: 'determinate', percent: 85, stage: 'Codificando WAV sin pérdida...' });
      const blob = encodeWav(channels, sr);
      return {
        outputs: [{ blob, fileName: `${baseName}-${operationId}.wav`, mimeType: 'audio/wav' }],
        summary: { Canales: channels.length, FrecuenciaHz: sr, TamañoKB: Math.round(blob.size / 1024) },
      };
    } finally {
      await ctx.close();
    }
  }
}
