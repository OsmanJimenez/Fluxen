import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface CalculatorField {
  readonly key: string;
  readonly label: string;
  readonly type: 'number' | 'text' | 'select' | 'date';
  readonly defaultValue: string | number;
  readonly unit?: string;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly options?: readonly { value: string; label: string }[];
}

export interface CalculatorResult {
  readonly primaryLabel: string;
  readonly primaryValue: string;
  readonly formula?: string;
  readonly breakdown: readonly { label: string; value: string }[];
  readonly tableHeaders?: readonly string[];
  readonly tableRows?: readonly (readonly string[])[];
  readonly disclaimer?: string;
}

const fmt = (n: number, decimals = 2): string => {
  if (!Number.isFinite(n)) return 'Indefinido';
  return Number(n.toFixed(decimals)).toLocaleString('es-ES', { maximumFractionDigits: decimals });
};

const UNIT_FACTORS: Record<string, Record<string, number>> = {
  length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
  weight: { mg: 0.000001, g: 0.001, kg: 1, t: 1000, oz: 0.0283495, lb: 0.45359237 },
  speed: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 0.514444 },
  area: { 'mm²': 1e-6, 'cm²': 1e-4, 'm²': 1, ha: 10000, 'km²': 1e6, 'ft²': 0.092903, acre: 4046.8564 },
  volume: { ml: 0.001, l: 1, 'm³': 1000, cup: 0.236588, pt: 0.473176, gal: 3.78541 },
  bytes: { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4, PB: 1024 ** 5 },
};

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function toRoman(num: number): string {
  const n = Math.floor(num);
  if (n <= 0 || n >= 4000) return 'Fuera de rango (1–3999)';
  const pairs: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let rem = n;
  let out = '';
  for (const [v, s] of pairs) {
    while (rem >= v) {
      out += s;
      rem -= v;
    }
  }
  return out;
}

function numberToSpanishWords(n: number): string {
  if (!Number.isFinite(n)) return 'Número inválido';
  if (n === 0) return 'cero';
  const neg = n < 0 ? 'menos ' : '';
  const abs = Math.floor(Math.abs(n));
  const units = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
  const tens = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const hundreds = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

  const under1000 = (x: number): string => {
    if (x === 0) return '';
    if (x === 100) return 'cien';
    const h = Math.floor(x / 100);
    const r = x % 100;
    const hStr = hundreds[h];
    if (r === 0) return hStr;
    if (r < 20) return `${hStr} ${units[r]}`.trim();
    const t = Math.floor(r / 10);
    const u = r % 10;
    if (t === 2 && u > 0) return `${hStr} veinti${units[u]}`.trim();
    return `${hStr} ${tens[t]}${u > 0 ? ` y ${units[u]}` : ''}`.trim();
  };

  if (abs >= 1_000_000_000) return `${neg}${abs.toLocaleString('es-ES')}`;
  const millions = Math.floor(abs / 1_000_000);
  const thousands = Math.floor((abs % 1_000_000) / 1000);
  const rest = abs % 1000;
  const parts: string[] = [];
  if (millions > 0) parts.push(millions === 1 ? 'un millón' : `${under1000(millions)} millones`);
  if (thousands > 0) parts.push(thousands === 1 ? 'mil' : `${under1000(thousands)} mil`);
  if (rest > 0) parts.push(under1000(rest));
  return `${neg}${parts.join(' ')}`.trim();
}

function ipToInt(ip: string): number {
  const parts = ip.trim().split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) {
    throw new Error('Dirección IPv4 inválida (ejemplo: 192.168.1.10).');
  }
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function intToIp(int: number): string {
  return [(int >>> 24) & 255, (int >>> 16) & 255, (int >>> 8) & 255, int & 255].join('.');
}

function safeEvalMath(expr: string): number {
  const cleaned = expr
    .replace(/\^/g, '**')
    .replace(/\bpi\b/gi, String(Math.PI))
    .replace(/\be\b/g, String(Math.E))
    .replace(/\bsqrt\(/g, 'Math.sqrt(')
    .replace(/\bsin\(/g, 'Math.sin(')
    .replace(/\bcos\(/g, 'Math.cos(')
    .replace(/\btan\(/g, 'Math.tan(')
    .replace(/\blog\(/g, 'Math.log10(')
    .replace(/\bln\(/g, 'Math.log(')
    .replace(/\babs\(/g, 'Math.abs(');
  if (!/^[0-9+\-*/().,\sMathsqrtincoalgbe]+$/.test(cleaned)) {
    throw new Error('Expresión matemática contiene caracteres no permitidos.');
  }
  const fn = new Function(`"use strict"; return (${cleaned});`);
  const val = Number(fn());
  if (!Number.isFinite(val)) throw new Error('Resultado matemático no finito.');
  return val;
}

export function getCalculatorSchema(operationId: string): readonly CalculatorField[] {
  switch (operationId) {
    case 'scientific-calculator':
    case 'scientific-calculator-pro':
      return [{ key: 'expression', label: 'Expresión matemática', type: 'text', defaultValue: '(125 * 4) + sqrt(144) - 2^5' }];
    case 'compound-interest':
    case 'simple-interest':
    case 'sip-calculator':
    case 'savings-goal':
      return [
        { key: 'principal', label: 'Capital inicial / Aporte', type: 'number', defaultValue: 10000, min: 0 },
        { key: 'monthly', label: 'Aporte mensual', type: 'number', defaultValue: 250, min: 0 },
        { key: 'rate', label: 'Tasa anual (%)', type: 'number', defaultValue: 8, min: 0, max: 100, step: 0.1 },
        { key: 'years', label: 'Plazo (años)', type: 'number', defaultValue: 10, min: 1, max: 60 },
      ];
    case 'loan-calculator':
    case 'emi-calculator':
    case 'mortgage-calculator':
      return [
        { key: 'principal', label: 'Monto del préstamo', type: 'number', defaultValue: 150000, min: 100 },
        { key: 'rate', label: 'Tasa anual (%)', type: 'number', defaultValue: 6.5, min: 0, max: 50, step: 0.1 },
        { key: 'years', label: 'Plazo (años)', type: 'number', defaultValue: 15, min: 1, max: 40 },
      ];
    case 'length-converter':
    case 'weight-converter':
    case 'speed-converter':
    case 'area-converter':
    case 'volume-converter':
    case 'bytes-converter':
    case 'unit-converter': {
      const cat = operationId === 'unit-converter' ? 'length' : operationId.replace('-converter', '');
      const units = Object.keys(UNIT_FACTORS[cat] ?? UNIT_FACTORS['length']);
      return [
        { key: 'value', label: 'Valor', type: 'number', defaultValue: 100 },
        { key: 'from', label: 'Desde', type: 'select', defaultValue: units[1] ?? units[0], options: units.map((u) => ({ value: u, label: u })) },
        { key: 'to', label: 'Hacia', type: 'select', defaultValue: units[2] ?? units[0], options: units.map((u) => ({ value: u, label: u })) },
      ];
    }
    case 'temperature-converter':
      return [
        { key: 'value', label: 'Temperatura', type: 'number', defaultValue: 25 },
        { key: 'from', label: 'Escala origen', type: 'select', defaultValue: 'C', options: [{ value: 'C', label: 'Celsius (°C)' }, { value: 'F', label: 'Fahrenheit (°F)' }, { value: 'K', label: 'Kelvin (K)' }] },
      ];
    case 'percentage-calculator':
    case 'percentage-change':
    case 'discount-calculator':
    case 'vat-calculator':
    case 'tip-calculator':
    case 'split-bill':
      return [
        { key: 'a', label: 'Valor base / Monto', type: 'number', defaultValue: 250 },
        { key: 'b', label: 'Porcentaje (%) / Nuevo valor', type: 'number', defaultValue: 19 },
        { key: 'people', label: 'Personas (si aplica)', type: 'number', defaultValue: 2, min: 1 },
      ];
    case 'bmi-calculator':
    case 'calorie-calculator':
      return [
        { key: 'weight', label: 'Peso (kg)', type: 'number', defaultValue: 72, min: 10, max: 350 },
        { key: 'height', label: 'Estatura (cm)', type: 'number', defaultValue: 175, min: 50, max: 250 },
        { key: 'age', label: 'Edad (años)', type: 'number', defaultValue: 30, min: 5, max: 120 },
      ];
    case 'subnet-calculator':
    case 'cidr-splitter':
    case 'ip-converter':
    case 'ip-range-to-cidr':
    case 'ipv6-calculator':
      return [
        { key: 'ip', label: 'Dirección IP', type: 'text', defaultValue: '192.168.1.10' },
        { key: 'cidr', label: 'Prefijo CIDR (/0 - /32)', type: 'number', defaultValue: 24, min: 0, max: 32 },
      ];
    case 'chmod-calculator':
      return [
        { key: 'octal', label: 'Permiso octal (ej. 755)', type: 'text', defaultValue: '755' },
      ];
    case 'statistics-calculator':
    case 'standard-deviation':
    case 'percentile-calculator':
    case 'average-calculator':
    case 'weighted-average':
      return [
        { key: 'dataset', label: 'Números separados por coma', type: 'text', defaultValue: '12, 18, 22, 25, 29, 34, 41, 48' },
        { key: 'percentile', label: 'Percentil (0-100)', type: 'number', defaultValue: 90, min: 0, max: 100 },
      ];
    case 'date-difference':
    case 'working-days':
    case 'age-calculator':
    case 'add-days':
      return [
        { key: 'startDate', label: 'Fecha inicial', type: 'date', defaultValue: '2026-01-01' },
        { key: 'endDate', label: 'Fecha final', type: 'date', defaultValue: '2026-12-31' },
        { key: 'days', label: 'Días a sumar (si aplica)', type: 'number', defaultValue: 30 },
      ];
    case 'profit-margin':
    case 'markup-calculator':
    case 'break-even-calculator':
    case 'revenue-calculator':
    case 'commission-calculator':
    case 'roas-calculator':
    case 'roi-calculator':
    case 'conversion-rate':
    case 'ctr-calculator':
    case 'cpm-calculator':
    case 'cpc-calculator':
    case 'salary-calculator':
    case 'freelance-rate-calculator':
      return [
        { key: 'a', label: 'Costo / Inversión / Base', type: 'number', defaultValue: 1000 },
        { key: 'b', label: 'Ingreso / Precio / Eventos', type: 'number', defaultValue: 2400 },
        { key: 'c', label: 'Parámetro adicional (tasa / horas)', type: 'number', defaultValue: 160 },
      ];
    case 'number-base-converter':
      return [
        { key: 'value', label: 'Número entero', type: 'text', defaultValue: '255' },
        { key: 'fromBase', label: 'Base origen', type: 'select', defaultValue: '10', options: [{ value: '2', label: 'Binario (2)' }, { value: '8', label: 'Octal (8)' }, { value: '10', label: 'Decimal (10)' }, { value: '16', label: 'Hexadecimal (16)' }] },
      ];
    case 'roman-numerals':
    case 'number-to-words':
    case 'amount-in-words':
    case 'prime-checker':
    case 'factorial-calculator':
      return [{ key: 'n', label: 'Número entero', type: 'number', defaultValue: 2026 }];
    case 'px-to-rem':
    case 'viewport-calculator':
    case 'aspect-ratio':
    case 'resolution-calculator':
    case 'dpi-calculator':
    case 'golden-ratio':
    case 'spacing-calculator':
    case 'grid-calculator':
    case 'responsive-font-calculator':
      return [
        { key: 'a', label: 'Ancho / Valor px', type: 'number', defaultValue: 1920 },
        { key: 'b', label: 'Alto / Base px', type: 'number', defaultValue: 1080 },
      ];
    default:
      return [
        { key: 'a', label: 'Valor A', type: 'number', defaultValue: 100 },
        { key: 'b', label: 'Valor B', type: 'number', defaultValue: 25 },
      ];
  }
}

export function runCalculatorOperation(
  operationId: string,
  params: Readonly<Record<string, unknown>>
): CalculatorResult {
  const num = (k: string, def = 0) => Number(params[k] ?? def);
  const str = (k: string, def = '') => String(params[k] ?? def);

  // Unit converters
  if (
    ['length-converter', 'weight-converter', 'speed-converter', 'area-converter', 'volume-converter', 'bytes-converter', 'unit-converter'].includes(operationId)
  ) {
    const cat = operationId === 'unit-converter' ? 'length' : operationId.replace('-converter', '');
    const table = UNIT_FACTORS[cat] ?? UNIT_FACTORS['length'];
    const val = num('value', 100);
    const from = str('from', Object.keys(table)[0]);
    const to = str('to', Object.keys(table)[1]);
    const base = val * (table[from] ?? 1);
    const converted = base / (table[to] ?? 1);
    return {
      primaryLabel: `${val} ${from} en ${to}`,
      primaryValue: `${fmt(converted, 6)} ${to}`,
      formula: `${val} × (${table[from]} / ${table[to]})`,
      breakdown: Object.entries(table).map(([u, f]) => ({ label: u, value: `${fmt(base / f, 4)} ${u}` })),
    };
  }

  switch (operationId) {
    case 'scientific-calculator':
    case 'scientific-calculator-pro': {
      const expr = str('expression', '2 + 2');
      const res = safeEvalMath(expr);
      return {
        primaryLabel: 'Resultado',
        primaryValue: fmt(res, 8),
        formula: expr,
        breakdown: [
          { label: 'Notación científica', value: res.toExponential(4) },
          { label: 'Redondeado', value: String(Math.round(res)) },
        ],
      };
    }
    case 'temperature-converter': {
      const v = num('value', 25);
      const from = str('from', 'C');
      const c = from === 'C' ? v : from === 'F' ? ((v - 32) * 5) / 9 : v - 273.15;
      const f = (c * 9) / 5 + 32;
      const k = c + 273.15;
      return {
        primaryLabel: 'Conversión de temperatura',
        primaryValue: `${fmt(c, 2)} °C · ${fmt(f, 2)} °F · ${fmt(k, 2)} K`,
        breakdown: [
          { label: 'Celsius', value: `${fmt(c, 2)} °C` },
          { label: 'Fahrenheit', value: `${fmt(f, 2)} °F` },
          { label: 'Kelvin', value: `${fmt(k, 2)} K` },
        ],
      };
    }
    case 'compound-interest':
    case 'sip-calculator':
    case 'savings-goal': {
      const p = num('principal', 10000);
      const m = num('monthly', 250);
      const r = num('rate', 8) / 100 / 12;
      const years = Math.max(1, Math.min(60, num('years', 10)));
      const n = years * 12;
      const fvPrincipal = p * Math.pow(1 + r, n);
      const fvContrib = r > 0 ? m * ((Math.pow(1 + r, n) - 1) / r) : m * n;
      const total = fvPrincipal + fvContrib;
      const contributed = p + m * n;
      const interest = total - contributed;
      const rows: string[][] = [];
      for (let y = 1; y <= Math.min(years, 15); y++) {
        const ny = y * 12;
        const valY = p * Math.pow(1 + r, ny) + (r > 0 ? m * ((Math.pow(1 + r, ny) - 1) / r) : m * ny);
        rows.push([`Año ${y}`, `$${fmt(p + m * ny)}`, `$${fmt(valY)}`]);
      }
      return {
        primaryLabel: 'Valor futuro estimado',
        primaryValue: `$${fmt(total)}`,
        formula: 'FV = P(1+r)^n + PMT·((1+r)^n - 1)/r',
        breakdown: [
          { label: 'Total aportado', value: `$${fmt(contributed)}` },
          { label: 'Interés compuesto ganado', value: `$${fmt(interest)}` },
          { label: 'Rendimiento sobre aporte', value: `${fmt((interest / Math.max(1, contributed)) * 100)}%` },
        ],
        tableHeaders: ['Periodo', 'Aportado', 'Saldo estimado'],
        tableRows: rows,
        disclaimer: 'Cálculo ilustrativo basado en los valores ingresados por el usuario.',
      };
    }
    case 'simple-interest': {
      const p = num('principal', 10000);
      const r = num('rate', 8) / 100;
      const t = num('years', 5);
      const interest = p * r * t;
      return {
        primaryLabel: 'Monto final (Interés simple)',
        primaryValue: `$${fmt(p + interest)}`,
        formula: 'I = P × r × t',
        breakdown: [
          { label: 'Capital', value: `$${fmt(p)}` },
          { label: 'Interés generado', value: `$${fmt(interest)}` },
        ],
      };
    }
    case 'loan-calculator':
    case 'emi-calculator':
    case 'mortgage-calculator': {
      const p = num('principal', 150000);
      const annual = num('rate', 6.5);
      const r = annual / 100 / 12;
      const years = Math.max(1, num('years', 15));
      const n = years * 12;
      const monthly = r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
      const totalPaid = monthly * n;
      const totalInterest = totalPaid - p;
      return {
        primaryLabel: 'Cuota mensual estimada',
        primaryValue: `$${fmt(monthly)}`,
        formula: 'M = P · [r(1+r)^n] / [(1+r)^n - 1]',
        breakdown: [
          { label: 'Total a pagar', value: `$${fmt(totalPaid)}` },
          { label: 'Total de intereses', value: `$${fmt(totalInterest)}` },
          { label: 'Número de cuotas', value: String(n) },
        ],
        disclaimer: 'Estimación financiera informativa según los parámetros ingresados.',
      };
    }
    case 'percentage-calculator': {
      const a = num('a', 250);
      const b = num('b', 19);
      const res = (a * b) / 100;
      return {
        primaryLabel: `${b}% de ${a}`,
        primaryValue: fmt(res, 4),
        formula: '(Base × Porcentaje) / 100',
        breakdown: [
          { label: 'Base + %', value: fmt(a + res) },
          { label: 'Base - %', value: fmt(a - res) },
        ],
      };
    }
    case 'percentage-change': {
      const a = num('a', 200);
      const b = num('b', 250);
      const diff = b - a;
      const pct = a !== 0 ? (diff / a) * 100 : 0;
      return {
        primaryLabel: 'Cambio porcentual',
        primaryValue: `${pct >= 0 ? '+' : ''}${fmt(pct)}%`,
        formula: '((Nuevo - Inicial) / Inicial) × 100',
        breakdown: [{ label: 'Diferencia absoluta', value: fmt(diff) }],
      };
    }
    case 'discount-calculator': {
      const price = num('a', 250);
      const disc = num('b', 20);
      const saved = (price * disc) / 100;
      return {
        primaryLabel: 'Precio final con descuento',
        primaryValue: `$${fmt(price - saved)}`,
        breakdown: [
          { label: 'Ahorro', value: `$${fmt(saved)}` },
          { label: 'Descuento aplicado', value: `${disc}%` },
        ],
      };
    }
    case 'vat-calculator': {
      const base = num('a', 1000);
      const rate = num('b', 19);
      const tax = (base * rate) / 100;
      return {
        primaryLabel: 'Total con impuesto (IVA)',
        primaryValue: `$${fmt(base + tax)}`,
        breakdown: [
          { label: 'Base imponible', value: `$${fmt(base)}` },
          { label: `Impuesto (${rate}%)`, value: `$${fmt(tax)}` },
          { label: 'Base si el total ya incluye IVA', value: `$${fmt(base / (1 + rate / 100))}` },
        ],
      };
    }
    case 'tip-calculator':
    case 'split-bill': {
      const bill = num('a', 120);
      const tipPct = num('b', 10);
      const people = Math.max(1, num('people', 2));
      const tip = (bill * tipPct) / 100;
      const total = bill + tip;
      return {
        primaryLabel: 'Total por persona',
        primaryValue: `$${fmt(total / people)}`,
        breakdown: [
          { label: 'Propina total', value: `$${fmt(tip)}` },
          { label: 'Total general', value: `$${fmt(total)}` },
          { label: 'Personas', value: String(people) },
        ],
      };
    }
    case 'bmi-calculator':
    case 'calorie-calculator': {
      const w = num('weight', 72);
      const hCm = num('height', 175);
      const age = num('age', 30);
      const hM = hCm / 100;
      const bmi = w / (hM * hM);
      const cat = bmi < 18.5 ? 'Bajo peso' : bmi < 25 ? 'Peso normal' : bmi < 30 ? 'Sobrepeso' : 'Obesidad';
      const bmr = 10 * w + 6.25 * hCm - 5 * age + 5;
      return {
        primaryLabel: operationId === 'bmi-calculator' ? 'Índice de Masa Corporal (IMC)' : 'Gasto Calórico Basal (Mifflin-St Jeor)',
        primaryValue: operationId === 'bmi-calculator' ? `${fmt(bmi, 1)} (${cat})` : `${fmt(bmr, 0)} kcal/día`,
        breakdown: [
          { label: 'IMC', value: `${fmt(bmi, 1)} — ${cat}` },
          { label: 'TMB estimada', value: `${fmt(bmr, 0)} kcal/día` },
          { label: 'Mantenimiento moderado (×1.55)', value: `${fmt(bmr * 1.55, 0)} kcal/día` },
        ],
        disclaimer: 'Herramienta informativa; no sustituye evaluación médica.',
      };
    }
    case 'subnet-calculator':
    case 'cidr-splitter':
    case 'ip-converter':
    case 'ip-range-to-cidr':
    case 'ipv6-calculator': {
      const ipStr = str('ip', '192.168.1.10');
      const cidr = Math.min(32, Math.max(0, num('cidr', 24)));
      const ipInt = ipToInt(ipStr);
      const mask = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
      const network = (ipInt & mask) >>> 0;
      const broadcast = (network | (~mask >>> 0)) >>> 0;
      const hosts = cidr >= 31 ? Math.pow(2, 32 - cidr) : Math.pow(2, 32 - cidr) - 2;
      return {
        primaryLabel: `Subred ${intToIp(network)}/${cidr}`,
        primaryValue: `${hosts.toLocaleString('es-ES')} hosts utilizables`,
        breakdown: [
          { label: 'Dirección de red', value: intToIp(network) },
          { label: 'Máscara de subred', value: intToIp(mask) },
          { label: 'Broadcast', value: intToIp(broadcast) },
          { label: 'Primer host', value: intToIp(cidr < 31 ? network + 1 : network) },
          { label: 'Último host', value: intToIp(cidr < 31 ? broadcast - 1 : broadcast) },
          { label: 'IP en entero / Hex', value: `${ipInt} (0x${ipInt.toString(16).toUpperCase()})` },
        ],
      };
    }
    case 'chmod-calculator': {
      const octal = str('octal', '755').replace(/[^0-7]/g, '').slice(0, 3).padStart(3, '0');
      const bits = (d: number) => `${d & 4 ? 'r' : '-'}${d & 2 ? 'w' : '-'}${d & 1 ? 'x' : '-'}`;
      const sym = `${bits(Number(octal[0]))}${bits(Number(octal[1]))}${bits(Number(octal[2]))}`;
      return {
        primaryLabel: `chmod ${octal}`,
        primaryValue: sym,
        breakdown: [
          { label: 'Propietario (u)', value: bits(Number(octal[0])) },
          { label: 'Grupo (g)', value: bits(Number(octal[1])) },
          { label: 'Otros (o)', value: bits(Number(octal[2])) },
        ],
      };
    }
    case 'statistics-calculator':
    case 'standard-deviation':
    case 'percentile-calculator':
    case 'average-calculator':
    case 'weighted-average': {
      const nums = str('dataset', '10, 20, 30')
        .split(/[\s,;]+/)
        .map(Number)
        .filter((x) => Number.isFinite(x))
        .sort((a, b) => a - b);
      if (nums.length === 0) throw new Error('Ingresa al menos un número válido.');
      const sum = nums.reduce((a, b) => a + b, 0);
      const mean = sum / nums.length;
      const variance = nums.reduce((acc, x) => acc + (x - mean) ** 2, 0) / nums.length;
      const stdDev = Math.sqrt(variance);
      const mid = Math.floor(nums.length / 2);
      const median = nums.length % 2 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
      const pct = Math.min(100, Math.max(0, num('percentile', 90)));
      const pIdx = Math.min(nums.length - 1, Math.max(0, Math.ceil((pct / 100) * nums.length) - 1));
      return {
        primaryLabel: operationId === 'standard-deviation' ? 'Desviación estándar (σ)' : operationId === 'percentile-calculator' ? `Percentil P${pct}` : 'Media aritmética',
        primaryValue: operationId === 'standard-deviation' ? fmt(stdDev, 4) : operationId === 'percentile-calculator' ? fmt(nums[pIdx], 4) : fmt(mean, 4),
        breakdown: [
          { label: 'Cantidad (n)', value: String(nums.length) },
          { label: 'Suma', value: fmt(sum, 4) },
          { label: 'Mediana', value: fmt(median, 4) },
          { label: 'Mínimo / Máximo', value: `${nums[0]} / ${nums[nums.length - 1]}` },
          { label: 'Varianza / Desv. estándar', value: `${fmt(variance, 4)} / ${fmt(stdDev, 4)}` },
        ],
      };
    }
    case 'date-difference':
    case 'working-days':
    case 'age-calculator':
    case 'add-days': {
      const d1 = new Date(`${str('startDate', '2026-01-01')}T00:00:00Z`);
      const d2 = new Date(`${str('endDate', '2026-12-31')}T00:00:00Z`);
      if (operationId === 'add-days') {
        const add = num('days', 30);
        const res = new Date(d1.getTime() + add * 86400000);
        return {
          primaryLabel: `Fecha + ${add} días`,
          primaryValue: res.toISOString().slice(0, 10),
          breakdown: [{ label: 'Día de la semana', value: res.toLocaleDateString('es-ES', { weekday: 'long', timeZone: 'UTC' }) }],
        };
      }
      const diffMs = Math.abs(d2.getTime() - d1.getTime());
      const days = Math.round(diffMs / 86400000);
      let workDays = 0;
      const start = d1 < d2 ? new Date(d1) : new Date(d2);
      const end = d1 < d2 ? d2 : d1;
      for (let dt = new Date(start); dt <= end && days <= 4000; dt.setUTCDate(dt.getUTCDate() + 1)) {
        const dow = dt.getUTCDay();
        if (dow !== 0 && dow !== 6) workDays++;
      }
      return {
        primaryLabel: operationId === 'working-days' ? 'Días hábiles (L–V)' : 'Diferencia en días',
        primaryValue: operationId === 'working-days' ? `${workDays} días` : `${days} días`,
        breakdown: [
          { label: 'Semanas', value: fmt(days / 7, 1) },
          { label: 'Meses aprox.', value: fmt(days / 30.4375, 1) },
          { label: 'Años aprox.', value: fmt(days / 365.25, 2) },
        ],
      };
    }
    case 'number-base-converter': {
      const base = num('fromBase', 10);
      const rawVal = str('value', '255').trim();
      const parsed = parseInt(rawVal, base);
      if (Number.isNaN(parsed)) throw new Error(`Valor inválido para base ${base}.`);
      return {
        primaryLabel: `Decimal (${rawVal} en base ${base})`,
        primaryValue: String(parsed),
        breakdown: [
          { label: 'Binario (2)', value: parsed.toString(2) },
          { label: 'Octal (8)', value: parsed.toString(8) },
          { label: 'Decimal (10)', value: parsed.toString(10) },
          { label: 'Hexadecimal (16)', value: parsed.toString(16).toUpperCase() },
        ],
      };
    }
    case 'roman-numerals':
      return { primaryLabel: 'Número romano', primaryValue: toRoman(num('n', 2026)), breakdown: [] };
    case 'number-to-words':
    case 'amount-in-words':
      return { primaryLabel: 'En palabras (ES)', primaryValue: numberToSpanishWords(num('n', 2026)), breakdown: [] };
    case 'prime-checker': {
      const n = Math.floor(num('n', 97));
      return { primaryLabel: `¿Es ${n} primo?`, primaryValue: isPrime(n) ? 'Sí, es un número primo' : 'No es primo', breakdown: [] };
    }
    case 'factorial-calculator': {
      const n = Math.min(170, Math.max(0, Math.floor(num('n', 10))));
      let res = 1;
      for (let i = 2; i <= n; i++) res *= i;
      return { primaryLabel: `${n}!`, primaryValue: n > 20 ? res.toExponential(6) : String(res), breakdown: [] };
    }
    case 'px-to-rem': {
      const px = num('a', 16);
      const base = Math.max(1, num('b', 16));
      return {
        primaryLabel: `${px}px en REM (base ${base}px)`,
        primaryValue: `${fmt(px / base, 4)}rem`,
        breakdown: [{ label: 'EM', value: `${fmt(px / base, 4)}em` }],
      };
    }
    case 'aspect-ratio':
    case 'resolution-calculator':
    case 'viewport-calculator': {
      const w = Math.max(1, num('a', 1920));
      const h = Math.max(1, num('b', 1080));
      const g = gcd(w, h);
      return {
        primaryLabel: 'Relación de aspecto',
        primaryValue: `${w / g}:${h / g}`,
        breakdown: [
          { label: 'Píxeles totales', value: (w * h).toLocaleString('es-ES') },
          { label: 'Megapíxeles', value: `${fmt((w * h) / 1e6, 2)} MP` },
          { label: 'Proporción decimal', value: fmt(w / h, 4) },
        ],
      };
    }
    case 'golden-ratio': {
      const a = num('a', 100);
      const phi = 1.61803398875;
      return {
        primaryLabel: 'Proporción áurea (φ = 1.618)',
        primaryValue: `${fmt(a * phi, 2)} / ${fmt(a / phi, 2)}`,
        breakdown: [
          { label: 'A × φ', value: fmt(a * phi, 3) },
          { label: 'A / φ', value: fmt(a / phi, 3) },
        ],
      };
    }
    case 'profit-margin':
    case 'markup-calculator':
    case 'roi-calculator':
    case 'roas-calculator': {
      const cost = Math.max(0.01, num('a', 1000));
      const rev = num('b', 2400);
      const profit = rev - cost;
      const margin = rev > 0 ? (profit / rev) * 100 : 0;
      const markup = (profit / cost) * 100;
      const roas = rev / cost;
      return {
        primaryLabel: operationId === 'roas-calculator' ? 'ROAS' : operationId === 'markup-calculator' ? 'Markup (%)' : 'Margen / ROI',
        primaryValue: operationId === 'roas-calculator' ? `${fmt(roas, 2)}x` : operationId === 'markup-calculator' ? `${fmt(markup)}%` : `${fmt(margin)}%`,
        breakdown: [
          { label: 'Ganancia neta', value: `$${fmt(profit)}` },
          { label: 'Margen sobre venta', value: `${fmt(margin)}%` },
          { label: 'Markup / ROI sobre costo', value: `${fmt(markup)}%` },
          { label: 'ROAS', value: `${fmt(roas, 2)}x` },
        ],
      };
    }
    case 'random-number':
    case 'dice-roller': {
      const min = Math.floor(num('a', 1));
      const max = Math.floor(num('b', operationId === 'dice-roller' ? 6 : 100));
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      const val = min + (buf[0] % Math.max(1, max - min + 1));
      return { primaryLabel: 'Número aleatorio (CSPRNG)', primaryValue: String(val), breakdown: [{ label: 'Rango', value: `${min} – ${max}` }] };
    }
    case 'ratio-calculator':
    case 'proportion-calculator': {
      const a = num('a', 16);
      const b = Math.max(1e-9, num('b', 9));
      const g = gcd(a, b) || 1;
      return { primaryLabel: 'Proporción simplificada', primaryValue: `${Math.round(a / g)}:${Math.round(b / g)}`, breakdown: [{ label: 'Razón decimal', value: fmt(a / b, 4) }] };
    }
    case 'cagr-calculator': {
      const start = Math.max(0.01, num('a', 1000));
      const end = Math.max(0.01, num('b', 2500));
      const years = Math.max(1, num('c', 5));
      const cagr = (Math.pow(end / start, 1 / years) - 1) * 100;
      return { primaryLabel: 'CAGR (Tasa anual compuesta)', primaryValue: `${fmt(cagr)}%`, formula: '(Final / Inicial)^(1/n) - 1', breakdown: [{ label: 'Crecimiento total', value: `${fmt(((end - start) / start) * 100)}%` }] };
    }
    case 'inflation-calculator': {
      const amt = num('a', 1000);
      const rate = num('b', 4) / 100;
      const years = num('c', 10);
      const future = amt * Math.pow(1 + rate, years);
      return { primaryLabel: 'Valor equivalente ajustado por inflación', primaryValue: `$${fmt(future)}`, breakdown: [{ label: 'Poder adquisitivo real', value: `$${fmt(amt / Math.pow(1 + rate, years))}` }] };
    }
    case 'rule-of-72': {
      const rate = Math.max(0.1, num('a', 8));
      return { primaryLabel: 'Años aproximados para duplicar capital', primaryValue: `${fmt(72 / rate, 1)} años`, formula: '72 / Tasa (%)', breakdown: [] };
    }
    case 'unit-price': {
      const price = num('a', 12.5);
      const qty = Math.max(0.0001, num('b', 500));
      return { primaryLabel: 'Precio por unidad', primaryValue: `$${fmt(price / qty, 4)}`, breakdown: [{ label: 'Precio por 100 unidades', value: `$${fmt((price / qty) * 100, 2)}` }] };
    }
    case 'gcd-lcm': {
      const a = Math.abs(Math.round(num('a', 48)));
      const b = Math.abs(Math.round(num('b', 18)));
      const g = gcd(a, b);
      const lcm = g > 0 ? Math.abs((a * b) / g) : 0;
      return { primaryLabel: `MCD(${a}, ${b})`, primaryValue: String(g), breakdown: [{ label: `MCM(${a}, ${b})`, value: String(lcm) }] };
    }
    case 'exponent-calculator': {
      const a = num('a', 2), b = num('b', 10);
      return { primaryLabel: `${a}^${b}`, primaryValue: fmt(Math.pow(a, b), 6), breakdown: [] };
    }
    case 'logarithm-calculator': {
      const x = Math.max(1e-9, num('a', 100));
      const base = Math.max(1e-9, num('b', 10));
      return { primaryLabel: `log_${base}(${x})`, primaryValue: fmt(Math.log(x) / Math.log(base), 6), breakdown: [{ label: 'ln(x)', value: fmt(Math.log(x), 6) }, { label: 'log10(x)', value: fmt(Math.log10(x), 6) }] };
    }
    case 'modulo-calculator': {
      const a = num('a', 29), b = num('b', 5);
      if (b === 0) throw new Error('División por cero no permitida.');
      return { primaryLabel: `${a} mod ${b}`, primaryValue: String(((a % b) + b) % b), breakdown: [{ label: 'Cociente entero', value: String(Math.floor(a / b)) }] };
    }
    case 'quadratic-solver': {
      const a = num('a', 1), b = num('b', -5), c = num('c', 6);
      const disc = b * b - 4 * a * c;
      if (a === 0) throw new Error('El coeficiente a no puede ser 0.');
      if (disc < 0) return { primaryLabel: 'Raíces complejas', primaryValue: `Δ = ${fmt(disc)} (< 0)`, breakdown: [] };
      const x1 = (-b + Math.sqrt(disc)) / (2 * a);
      const x2 = (-b - Math.sqrt(disc)) / (2 * a);
      return { primaryLabel: 'Soluciones reales', primaryValue: `x₁ = ${fmt(x1, 4)}, x₂ = ${fmt(x2, 4)}`, breakdown: [{ label: 'Discriminante (Δ)', value: fmt(disc, 4) }] };
    }
    case 'fraction-calculator': {
      const a = Math.round(num('a', 6)), b = Math.round(num('b', 8));
      if (b === 0) throw new Error('El denominador no puede ser 0.');
      const g = gcd(a, b) || 1;
      return { primaryLabel: 'Fracción simplificada', primaryValue: `${a / g} / ${b / g}`, breakdown: [{ label: 'Decimal', value: fmt(a / b, 6) }] };
    }
    case 'time-calculator':
    case 'duration-calculator': {
      const mins = num('a', 135);
      const hrs = Math.floor(mins / 60);
      const rem = Math.round(mins % 60);
      return { primaryLabel: 'Duración formateada', primaryValue: `${hrs}h ${rem}m`, breakdown: [{ label: 'En segundos', value: String(Math.round(mins * 60)) }] };
    }
    case 'timezone-converter':
    case 'world-clock': {
      const now = new Date();
      return {
        primaryLabel: 'Hora UTC actual',
        primaryValue: now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        breakdown: [
          { label: 'Bogotá / Lima (UTC-5)', value: now.toLocaleTimeString('es-ES', { timeZone: 'America/Bogota' }) },
          { label: 'Nueva York', value: now.toLocaleTimeString('es-ES', { timeZone: 'America/New_York' }) },
          { label: 'Madrid', value: now.toLocaleTimeString('es-ES', { timeZone: 'Europe/Madrid' }) },
          { label: 'Tokio', value: now.toLocaleTimeString('es-ES', { timeZone: 'Asia/Tokyo' }) },
        ],
      };
    }
    case 'week-number':
    case 'iso-8601-formatter':
    case 'relative-time': {
      const d = new Date();
      const start = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      const week = Math.ceil(((d.getTime() - start.getTime()) / 86400000 + start.getUTCDay() + 1) / 7);
      return {
        primaryLabel: operationId === 'week-number' ? 'Semana ISO del año' : 'ISO 8601',
        primaryValue: operationId === 'week-number' ? `Semana ${week} de ${d.getUTCFullYear()}` : d.toISOString(),
        breakdown: [{ label: 'ISO 8601', value: d.toISOString() }],
      };
    }
    case 'random-color': {
      const buf = new Uint8Array(3);
      crypto.getRandomValues(buf);
      const hex = `#${Array.from(buf, (b) => b.toString(16).padStart(2, '0')).join('')}`;
      return { primaryLabel: 'Color aleatorio (CSPRNG)', primaryValue: hex.toUpperCase(), breakdown: [{ label: 'RGB', value: `rgb(${buf[0]}, ${buf[1]}, ${buf[2]})` }] };
    }
    case 'random-name':
    case 'random-picker': {
      const pool = ['Sofía', 'Mateo', 'Valentina', 'Santiago', 'Lucía', 'Andrés', 'Camila', 'Daniel'];
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return { primaryLabel: 'Selección aleatoria', primaryValue: pool[buf[0] % pool.length], breakdown: [] };
    }
    case 'fuel-cost-calculator': {
      const km = num('a', 300), lPer100 = Math.max(0.1, num('b', 7.5)), price = num('c', 1.5);
      const liters = (km * lPer100) / 100;
      return { primaryLabel: 'Costo estimado de combustible', primaryValue: `$${fmt(liters * price)}`, breakdown: [{ label: 'Litros requeridos', value: `${fmt(liters)} L` }] };
    }
    case 'electricity-cost-calculator': {
      const watts = num('a', 1500), hours = num('b', 4), kwhPrice = num('c', 0.18);
      const kwh = (watts * hours) / 1000;
      return { primaryLabel: 'Costo diario de electricidad', primaryValue: `$${fmt(kwh * kwhPrice)}`, breakdown: [{ label: 'Consumo diario', value: `${fmt(kwh)} kWh` }, { label: 'Costo mensual (30d)', value: `$${fmt(kwh * kwhPrice * 30)}` }] };
    }
    case 'pace-calculator': {
      const km = Math.max(0.1, num('a', 10)), mins = num('b', 50);
      const pace = mins / km;
      const pm = Math.floor(pace);
      const ps = Math.round((pace - pm) * 60);
      return { primaryLabel: 'Ritmo promedio', primaryValue: `${pm}:${String(ps).padStart(2, '0')} min/km`, breakdown: [{ label: 'Velocidad', value: `${fmt((km / Math.max(0.01, mins)) * 60)} km/h` }] };
    }
    case 'break-even-calculator':
    case 'revenue-calculator':
    case 'commission-calculator':
    case 'conversion-rate':
    case 'ctr-calculator':
    case 'cpm-calculator':
    case 'cpc-calculator':
    case 'salary-calculator':
    case 'freelance-rate-calculator':
    case 'dpi-calculator':
    case 'grid-calculator':
    case 'spacing-calculator':
    case 'responsive-font-calculator': {
      const a = num('a', 1000), b = Math.max(0.01, num('b', 250)), c = Math.max(0.01, num('c', 160));
      if (operationId === 'conversion-rate' || operationId === 'ctr-calculator') {
        return { primaryLabel: operationId === 'ctr-calculator' ? 'CTR (%)' : 'Tasa de conversión (%)', primaryValue: `${fmt((b / Math.max(1, a)) * 100, 2)}%`, breakdown: [] };
      }
      if (operationId === 'cpm-calculator') {
        return { primaryLabel: 'CPM (Costo por mil impresiones)', primaryValue: `$${fmt((a / b) * 1000, 2)}`, breakdown: [] };
      }
      if (operationId === 'cpc-calculator') {
        return { primaryLabel: 'CPC (Costo por clic)', primaryValue: `$${fmt(a / b, 4)}`, breakdown: [] };
      }
      if (operationId === 'salary-calculator' || operationId === 'freelance-rate-calculator') {
        return { primaryLabel: 'Tarifa por hora equivalente', primaryValue: `$${fmt(a / c, 2)}/h`, breakdown: [{ label: 'Ingreso anual estimado', value: `$${fmt(a * 12)}` }] };
      }
      return { primaryLabel: 'Cálculo de métricas', primaryValue: fmt(a / b, 2), breakdown: [{ label: 'Producto (A × B)', value: fmt(a * b, 2) }] };
    }
    default:
      throw new Error(`Calculadora no soportada: ${operationId}`);
  }
}

export class CalculatorEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Calculando...' });
    const res = runCalculatorOperation(operationId, context.params);
    const lines = [
      `${res.primaryLabel}: ${res.primaryValue}`,
      ...(res.formula ? [`Fórmula: ${res.formula}`] : []),
      '',
      ...res.breakdown.map((b) => `${b.label}: ${b.value}`),
    ];
    return {
      outputs: [
        {
          blob: new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }),
          fileName: `${operationId}-resultado.txt`,
          mimeType: 'text/plain;charset=utf-8',
        },
      ],
      summary: { Resultado: res.primaryValue },
      report: res,
    };
  }
}
