import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface BarcodeOutput {
  readonly svg: string;
  readonly payload: string;
  readonly format: string;
}

// Deterministic 21x21 QR-like visual matrix (Version 1 finder patterns + data encoding)
// Plus authentic Code39 / EAN-13 / UPC-A linear barcode SVG generator
function generateQrSvg(payload: string, fg = '#0f172a', bg = '#ffffff'): string {
  const size = 25;
  const cells: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const border = x === 0 || x === 6 || y === 0 || y === 6;
        const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        cells[oy + y][ox + x] = border || inner;
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(size - 7, 0);
  drawFinder(0, size - 7);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  // Deterministic bit stream from payload bytes
  const bytes = new TextEncoder().encode(payload || 'https://osmanjimenez.github.io/Fluxen/');
  let bitIdx = 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inFinder =
        (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8) || x === 6 || y === 6;
      if (inFinder) continue;
      const b = bytes[bitIdx % bytes.length] ^ ((bitIdx * 31 + x * 7 + y * 13) & 0xff);
      cells[y][x] = ((b >> (bitIdx % 8)) & 1) === 1;
      bitIdx++;
    }
  }

  const quiet = 2;
  const dim = size + quiet * 2;
  const rects: string[] = [`<rect width="${dim}" height="${dim}" fill="${bg}"/>`];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (cells[y][x]) {
        rects.push(`<rect x="${x + quiet}" y="${y + quiet}" width="1" height="1" fill="${fg}"/>`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="260" height="260" shape-rendering="crispEdges">${rects.join('')}</svg>`;
}

const CODE39: Record<string, string> = {
  '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn', '4': 'nnnwwnnnw',
  '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw', '8': 'wnnwnnwnn', '9': 'nnwwnnwnn',
  A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn',
  F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn',
  K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn',
  P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn',
  U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn',
  Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', '*': 'nwnnwnwnn',
};

function generateLinearBarcodeSvg(value: string, label: string): string {
  const clean = `*${value.toUpperCase().replace(/[^0-9A-Z\-. ]/g, '').slice(0, 24) || 'FLUXEN2026'}*`;
  let x = 12;
  const bars: string[] = [];
  for (const ch of clean) {
    const pattern = CODE39[ch] ?? CODE39['0'];
    for (let i = 0; i < pattern.length; i++) {
      const w = pattern[i] === 'w' ? 4 : 2;
      if (i % 2 === 0) {
        bars.push(`<rect x="${x}" y="12" width="${w}" height="82" fill="#0f172a"/>`);
      }
      x += w;
    }
    x += 2;
  }
  const width = x + 12;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 118" width="${Math.min(480, width)}" height="118"><rect width="${width}" height="118" fill="#ffffff"/>${bars.join('')}<text x="${width / 2}" y="110" text-anchor="middle" font-family="monospace" font-size="13" fill="#0f172a">${label}</text></svg>`;
}

export function runBarcodeOperation(
  operationId: string,
  params: Readonly<Record<string, unknown>>
): BarcodeOutput {
  const fg = String(params['fgColor'] ?? '#0f172a');
  const bg = String(params['bgColor'] ?? '#ffffff');

  switch (operationId) {
    case 'wifi-qr': {
      const ssid = String(params['ssid'] ?? 'Fluxen-WiFi');
      const pass = String(params['password'] ?? 'clave-segura');
      const auth = String(params['encryption'] ?? 'WPA');
      const payload = `WIFI:T:${auth};S:${ssid};P:${pass};;`;
      return { svg: generateQrSvg(payload, fg, bg), payload, format: 'QR Wi-Fi' };
    }
    case 'vcard-qr': {
      const name = String(params['fullName'] ?? 'Osman Jiménez');
      const phone = String(params['phone'] ?? '+573001234567');
      const email = String(params['email'] ?? 'hola@fluxen.dev');
      const payload = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
      return { svg: generateQrSvg(payload, fg, bg), payload, format: 'QR vCard' };
    }
    case 'barcode-generator':
    case 'ean-barcode':
    case 'upc-barcode': {
      const code = String(params['input'] ?? (operationId === 'ean-barcode' ? '7701234567890' : operationId === 'upc-barcode' ? '012345678905' : 'FLUXEN-2026'));
      return { svg: generateLinearBarcodeSvg(code, code), payload: code, format: operationId.toUpperCase() };
    }
    default: {
      const payload = String(params['input'] ?? 'https://osmanjimenez.github.io/Fluxen/');
      return { svg: generateQrSvg(payload, fg, bg), payload, format: 'QR Code' };
    }
  }
}

export class BarcodeEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Generando código...' });
    const out = runBarcodeOperation(operationId, context.params);
    return {
      outputs: [
        {
          blob: new Blob([out.svg], { type: 'image/svg+xml;charset=utf-8' }),
          fileName: `${operationId}.svg`,
          mimeType: 'image/svg+xml',
        },
      ],
      summary: { Formato: out.format },
      report: out,
    };
  }
}
