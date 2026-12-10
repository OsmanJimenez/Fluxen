// Cardinal numbers & currency amounts in English words (up to quadrillions).

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCALES = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion'];

function chunkToWords(n: number): string {
  const parts: string[] = [];
  if (n >= 100) {
    parts.push(`${ONES[Math.floor(n / 100)]} hundred`);
    n %= 100;
  }
  if (n >= 20) {
    const t = TENS[Math.floor(n / 10)];
    const o = ONES[n % 10];
    parts.push(o ? `${t}-${o}` : t);
  } else if (n > 0) {
    parts.push(ONES[n]);
  }
  return parts.join(' ');
}

export function integerToEnglishWords(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return 'zero';
  const neg = n < 0;
  let rem = Math.floor(Math.abs(n));
  const groups: string[] = [];
  let scale = 0;
  while (rem > 0 && scale < SCALES.length) {
    const chunk = rem % 1000;
    if (chunk > 0) {
      const w = chunkToWords(chunk);
      groups.unshift(SCALES[scale] ? `${w} ${SCALES[scale]}` : w);
    }
    rem = Math.floor(rem / 1000);
    scale++;
  }
  return (neg ? 'minus ' : '') + groups.join(' ');
}

export function numberToEnglishWords(n: number): string {
  if (!Number.isFinite(n)) return '';
  const neg = n < 0;
  const abs = Math.abs(n);
  const intPart = Math.floor(abs);
  const str = abs.toString();
  const dotIdx = str.indexOf('.');
  let res = integerToEnglishWords(intPart);
  if (dotIdx !== -1) {
    const decDigits = str.slice(dotIdx + 1).split('').map((d) => (d === '0' ? 'zero' : ONES[Number(d)]));
    res += ' point ' + decDigits.join(' ');
  }
  return neg && intPart === 0 ? `minus ${res}` : neg ? `minus ${res}` : res;
}

export function amountToChequeWords(amount: number, currencyName = 'dollars', centName = 'cents'): string {
  if (!Number.isFinite(amount) || amount < 0) return '';
  const totalCents = Math.round(amount * 100);
  const whole = Math.floor(totalCents / 100);
  const cents = totalCents % 100;
  const wholeWords = integerToEnglishWords(whole);
  const cap = wholeWords.charAt(0).toUpperCase() + wholeWords.slice(1);
  if (cents === 0) return `${cap} ${currencyName} and 00/100`;
  return `${cap} ${currencyName} and ${integerToEnglishWords(cents)} ${centName} (${String(cents).padStart(2, '0')}/100)`;
}
