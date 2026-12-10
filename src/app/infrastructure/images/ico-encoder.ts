export interface IcoPngFrame {
  readonly size: number;
  readonly pngBytes: Uint8Array;
}

/**
 * Encodes one or more PNG frames (16x16..256x256) into a valid binary Windows .ico container.
 * Format: 6-byte ICONDIR + 16-byte ICONDIRENTRY per frame + raw PNG payloads.
 */
export function encodeMultiSizeIco(frames: readonly IcoPngFrame[]): Uint8Array {
  if (frames.length === 0) {
    throw new Error('Se requiere al menos un tamaño PNG para construir el archivo .ico.');
  }

  const headerSize = 6 + frames.length * 16;
  const payloadSize = frames.reduce((sum, f) => sum + f.pngBytes.byteLength, 0);
  const out = new Uint8Array(headerSize + payloadSize);
  const view = new DataView(out.buffer);

  // ICONDIR header
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type = 1 (ICO)
  view.setUint16(4, frames.length, true); // image count

  let dataOffset = headerSize;
  frames.forEach((frame, index) => {
    const entryOffset = 6 + index * 16;
    const dimByte = frame.size >= 256 ? 0 : Math.max(1, Math.min(255, Math.round(frame.size)));
    view.setUint8(entryOffset + 0, dimByte); // width
    view.setUint8(entryOffset + 1, dimByte); // height
    view.setUint8(entryOffset + 2, 0); // color palette
    view.setUint8(entryOffset + 3, 0); // reserved
    view.setUint16(entryOffset + 4, 1, true); // color planes
    view.setUint16(entryOffset + 6, 32, true); // bits per pixel
    view.setUint32(entryOffset + 8, frame.pngBytes.byteLength, true); // byte size
    view.setUint32(entryOffset + 12, dataOffset, true); // offset

    out.set(frame.pngBytes, dataOffset);
    dataOffset += frame.pngBytes.byteLength;
  });

  return out;
}
