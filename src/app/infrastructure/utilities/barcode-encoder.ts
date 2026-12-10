// Pure TypeScript 1D Barcode encoders: EAN-13, UPC-A, EAN-8, Code 39, Code 128B.

export type BarcodeFormat = 'code128' | 'ean13' | 'upca' | 'ean8' | 'code39';

export interface BarcodeResult {
  format: BarcodeFormat;
  normalizedValue: string;
  checkDigit?: string;
  bits: string; // '1' = black bar, '0' = white space
  svg: string;
}

const L_CODES = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const G_CODES = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const R_CODES = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
const EAN13_PARITY = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];

const CODE39_MAP: Record<string, string> = {
  '0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn',
  '6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn','A':'wnnnnwnnw','B':'nnwnnwnnw',
  'C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn','G':'nnnnnwwnw','H':'wnnnnwwnn',
  'I':'nnwnnwwnn','J':'nnnnwwwnn','K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww',
  'O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn','S':'nnwnnnwwn','T':'nnnnwnwwn',
  'U':'wwnnnnnnw','V':'nwwnnnnnw','W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn',
  '-':'nwnnnnwnw','.':'wwnnnnwnn',' ':'nwwnnnwnn','$':'nwnwnwnnn','/':'nwnwnnnwn','+':'nwnnnwnwn',
  '%':'nnnwnwnwn','*':'nwnnwnwnn',
};

const CODE128_PATTERNS = [
  '11011001100','11001101100','11001100110','10010011000','10010001100','10001001100','10011001000','10011000100',
  '10001100100','11001001000','11001000100','11000100100','10110011100','10011011100','10011001110','10111001100',
  '10011101100','10011100110','11001110010','11001011100','11001001110','11011100100','11001110100','11101101110',
  '11101001100','11100101100','11100100110','11101100100','11100110100','11100110010','11011011000','11011000110',
  '11000110110','10100011000','10001011000','10001000110','10110001000','10001101000','10001100010','11010001000',
  '11000101000','11000100010','10110111000','10110001110','10001101110','10111011000','10111000110','10001110110',
  '11101110110','11010001110','11000101110','11011101000','11011100010','11011101110','11101011000','11101000110',
  '11100010110','11101101000','11101100010','11100011010','11101111010','11001000010','11110001010','10100110000',
  '10100001100','10010110000','10010000110','10000101100','10000100110','10110010000','10110000100','10011010000',
  '10011000010','10000110100','10000110010','11000010010','11001010000','11110111010','11000010100','10001111010',
  '10100111100','10010111100','10010011110','10111100100','10011110100','10011110010','11110100100','11110010100',
  '11110010010','11011011110','11011110110','11110110110','10101111000','10100011110','10001011110','10111101000',
  '10111100010','11110101000','11110100010','10111011110','10111101110','11101011110','11110101110','11010000100',
  '11010010000','11010011100','1100011101011',
];

export function computeEan13CheckDigit(digits12: string): string {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(digits12[i]) * (i % 2 === 0 ? 1 : 3);
  }
  return String((10 - (sum % 10)) % 10);
}

export function computeUpcaCheckDigit(digits11: string): string {
  let sum = 0;
  for (let i = 0; i < 11; i++) {
    sum += Number(digits11[i]) * (i % 2 === 0 ? 3 : 1);
  }
  return String((10 - (sum % 10)) % 10);
}

export function computeEan8CheckDigit(digits7: string): string {
  let sum = 0;
  for (let i = 0; i < 7; i++) {
    sum += Number(digits7[i]) * (i % 2 === 0 ? 3 : 1);
  }
  return String((10 - (sum % 10)) % 10);
}

export function encodeBarcode(
  value: string,
  format: BarcodeFormat,
  opts: { barWidth?: number; height?: number; fg?: string; bg?: string; showText?: boolean } = {},
): BarcodeResult {
  const barWidth = opts.barWidth ?? 2;
  const height = opts.height ?? 90;
  const fg = opts.fg ?? '#0f172a';
  const bg = opts.bg ?? '#ffffff';
  const showText = opts.showText ?? true;

  let bits = '';
  let normalizedValue = value.trim();
  let checkDigit: string | undefined;

  if (format === 'ean13') {
    const digits = normalizedValue.replace(/\D/g, '');
    if (digits.length !== 12 && digits.length !== 13) {
      throw new Error('EAN-13 requiere 12 dígitos (o 13 incluyendo dígito verificador).');
    }
    const base12 = digits.slice(0, 12);
    checkDigit = computeEan13CheckDigit(base12);
    normalizedValue = base12 + checkDigit;
    const parity = EAN13_PARITY[Number(normalizedValue[0])];
    bits = '101';
    for (let i = 1; i <= 6; i++) {
      const d = Number(normalizedValue[i]);
      bits += parity[i - 1] === 'L' ? L_CODES[d] : G_CODES[d];
    }
    bits += '01010';
    for (let i = 7; i <= 12; i++) bits += R_CODES[Number(normalizedValue[i])];
    bits += '101';
  } else if (format === 'upca') {
    const digits = normalizedValue.replace(/\D/g, '');
    if (digits.length !== 11 && digits.length !== 12) {
      throw new Error('UPC-A requiere 11 dígitos (o 12 incluyendo dígito verificador).');
    }
    const base11 = digits.slice(0, 11);
    checkDigit = computeUpcaCheckDigit(base11);
    normalizedValue = base11 + checkDigit;
    bits = '101';
    for (let i = 0; i < 6; i++) bits += L_CODES[Number(normalizedValue[i])];
    bits += '01010';
    for (let i = 6; i < 12; i++) bits += R_CODES[Number(normalizedValue[i])];
    bits += '101';
  } else if (format === 'ean8') {
    const digits = normalizedValue.replace(/\D/g, '');
    if (digits.length !== 7 && digits.length !== 8) {
      throw new Error('EAN-8 requiere 7 dígitos (o 8 incluyendo dígito verificador).');
    }
    const base7 = digits.slice(0, 7);
    checkDigit = computeEan8CheckDigit(base7);
    normalizedValue = base7 + checkDigit;
    bits = '101';
    for (let i = 0; i < 4; i++) bits += L_CODES[Number(normalizedValue[i])];
    bits += '01010';
    for (let i = 4; i < 8; i++) bits += R_CODES[Number(normalizedValue[i])];
    bits += '101';
  } else if (format === 'code39') {
    normalizedValue = normalizedValue.toUpperCase();
    if (!normalizedValue) throw new Error('Ingresa texto para Code 39.');
    const wrapped = `*${normalizedValue}*`;
    const parts: string[] = [];
    for (const ch of wrapped) {
      const pat = CODE39_MAP[ch];
      if (!pat) throw new Error(`Carácter no soportado en Code 39: "${ch}"`);
      let seg = '';
      for (let i = 0; i < pat.length; i++) {
        const isBar = i % 2 === 0;
        const w = pat[i] === 'w' ? 3 : 1;
        seg += (isBar ? '1' : '0').repeat(w);
      }
      parts.push(seg);
    }
    bits = parts.join('0');
  } else {
    // Code 128B (ASCII 32..126)
    if (!normalizedValue) throw new Error('Ingresa texto para Code 128.');
    const codes: number[] = [104]; // Start B
    let checksum = 104;
    for (let i = 0; i < normalizedValue.length; i++) {
      const cc = normalizedValue.charCodeAt(i);
      if (cc < 32 || cc > 126) throw new Error(`Carácter fuera de ASCII imprimible (32-126): "${normalizedValue[i]}"`);
      const val = cc - 32;
      codes.push(val);
      checksum += val * (i + 1);
    }
    codes.push(checksum % 103);
    codes.push(106); // Stop
    bits = codes.map((c) => CODE128_PATTERNS[c]).join('');
  }

  const quiet = 10;
  const totalW = (bits.length + quiet * 2) * barWidth;
  const textH = showText ? 22 : 0;
  const totalH = height + textH + 12;
  const rects: string[] = [];
  let i = 0;
  while (i < bits.length) {
    if (bits[i] === '1') {
      let run = 1;
      while (i + run < bits.length && bits[i + run] === '1') run++;
      rects.push(`<rect x="${(i + quiet) * barWidth}" y="6" width="${run * barWidth}" height="${height}" fill="${fg}"/>`);
      i += run;
    } else {
      i++;
    }
  }
  const escapedText = normalizedValue.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const textEl = showText
    ? `<text x="${totalW / 2}" y="${height + 24}" text-anchor="middle" font-family="monospace" font-size="14" fill="${fg}">${escapedText}</text>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}"><rect width="${totalW}" height="${totalH}" fill="${bg}"/>${rects.join('')}${textEl}</svg>`;

  return { format, normalizedValue, checkDigit, bits, svg };
}
