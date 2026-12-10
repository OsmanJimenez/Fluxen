export interface PcmAudioData {
  readonly channels: readonly Float32Array[];
  readonly sampleRate: number;
  readonly duration: number;
}

export function encodePcmToWavBlob(
  channels: readonly Float32Array[],
  sampleRate: number,
): Blob {
  const numChannels = Math.max(1, channels.length);
  const length = channels[0]?.length ?? 0;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = length * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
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
      const s = Math.max(-1, Math.min(1, channels[ch][i] ?? 0));
      view.setInt16(offset, s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff), true);
      offset += 2;
    }
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

export function decodeWavBuffer(buffer: ArrayBuffer): PcmAudioData {
  const view = new DataView(buffer);
  const magic = String.fromCharCode(view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
  if (magic !== 'RIFF') throw new Error('Archivo WAV inválido (falta cabecera RIFF).');

  const numChannels = view.getUint16(22, true);
  const sampleRate = view.getUint32(24, true);
  const bitsPerSample = view.getUint16(34, true);
  if (bitsPerSample !== 16) throw new Error(`Solo se soporta WAV PCM de 16 bits en decodificación directa (recibido ${bitsPerSample}).`);

  // Find 'data' chunk
  let offset = 12;
  let dataOffset = 44;
  let dataSize = buffer.byteLength - 44;
  while (offset + 8 <= buffer.byteLength) {
    const id = String.fromCharCode(
      view.getUint8(offset),
      view.getUint8(offset + 1),
      view.getUint8(offset + 2),
      view.getUint8(offset + 3),
    );
    const size = view.getUint32(offset + 4, true);
    if (id === 'data') {
      dataOffset = offset + 8;
      dataSize = Math.min(size, buffer.byteLength - dataOffset);
      break;
    }
    offset += 8 + size;
  }

  const frameCount = Math.floor(dataSize / (numChannels * 2));
  const channels = Array.from({ length: numChannels }, () => new Float32Array(frameCount));
  let pos = dataOffset;
  for (let i = 0; i < frameCount; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      channels[ch][i] = view.getInt16(pos, true) / 0x8000;
      pos += 2;
    }
  }

  return { channels, sampleRate, duration: sampleRate > 0 ? frameCount / sampleRate : 0 };
}

export async function decodeAudioFileToPcm(file: File): Promise<PcmAudioData> {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const isWav =
    bytes.length >= 12 &&
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;

  if (typeof AudioContext !== 'undefined') {
    const ctx = new AudioContext();
    try {
      const audioBuf = await ctx.decodeAudioData(buf.slice(0));
      const channels = Array.from({ length: audioBuf.numberOfChannels }, (_, i) =>
        new Float32Array(audioBuf.getChannelData(i)),
      );
      return { channels, sampleRate: audioBuf.sampleRate, duration: audioBuf.duration };
    } catch (err) {
      if (isWav) return decodeWavBuffer(buf);
      throw err;
    } finally {
      await ctx.close().catch(() => undefined);
    }
  }

  if (isWav) return decodeWavBuffer(buf);
  throw new Error('AudioContext no está disponible en este entorno para decodificar formatos comprimidos.');
}

export function computePeakAndRms(channels: readonly Float32Array[]): {
  peak: number;
  peakDb: number;
  rmsDb: number;
} {
  let peak = 0;
  let sumSq = 0;
  let count = 0;
  for (const ch of channels) {
    for (let i = 0; i < ch.length; i++) {
      const a = Math.abs(ch[i]);
      if (a > peak) peak = a;
      sumSq += ch[i] * ch[i];
      count++;
    }
  }
  const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
  const toDb = (v: number) => (v > 1e-6 ? Math.round(20 * Math.log10(v) * 10) / 10 : -120);
  return { peak, peakDb: toDb(peak), rmsDb: toDb(rms) };
}

export function resamplePcmLinear(
  channels: readonly Float32Array[],
  rateRatio: number,
): Float32Array[] {
  const ratio = Math.max(0.25, Math.min(4, rateRatio));
  const srcLen = channels[0]?.length ?? 0;
  const dstLen = Math.max(1, Math.floor(srcLen / ratio));
  return channels.map((ch) => {
    const out = new Float32Array(dstLen);
    for (let i = 0; i < dstLen; i++) {
      const pos = i * ratio;
      const idx = Math.floor(pos);
      const frac = pos - idx;
      const s0 = ch[Math.min(idx, srcLen - 1)] ?? 0;
      const s1 = ch[Math.min(idx + 1, srcLen - 1)] ?? s0;
      out[i] = s0 + (s1 - s0) * frac;
    }
    return out;
  });
}

/**
 * Overlap-Add (OLA) time-stretcher that changes duration (tempo) while preserving pitch.
 */
export function timeStretchOla(
  channels: readonly Float32Array[],
  tempoFactor: number,
  sampleRate: number,
): Float32Array[] {
  const tempo = Math.max(0.5, Math.min(2.0, tempoFactor));
  const winSize = Math.max(256, Math.round(sampleRate * 0.04)); // 40ms Hann window
  const synHop = Math.floor(winSize / 2);
  const anaHop = Math.max(1, Math.round(synHop * tempo));
  const hann = new Float32Array(winSize);
  for (let i = 0; i < winSize; i++) {
    hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (winSize - 1)));
  }

  return channels.map((src) => {
    const outLen = Math.max(winSize, Math.floor(src.length / tempo));
    const out = new Float32Array(outLen);
    const norm = new Float32Array(outLen);
    let anaPos = 0;
    let synPos = 0;
    while (anaPos + winSize <= src.length && synPos + winSize <= outLen) {
      for (let i = 0; i < winSize; i++) {
        out[synPos + i] += src[anaPos + i] * hann[i];
        norm[synPos + i] += hann[i];
      }
      anaPos += anaHop;
      synPos += synHop;
    }
    for (let i = 0; i < outLen; i++) {
      if (norm[i] > 1e-4) out[i] = Math.max(-1, Math.min(1, out[i] / norm[i]));
    }
    return out;
  });
}
