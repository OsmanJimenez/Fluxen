import { describe, expect, it } from 'vitest';
import {
  PIPELINE_OPERATIONS,
  canConnectSteps,
  executeTextPipeline,
} from '../core/processing/pipeline.engine';
import { generateBusinessDocumentPdf } from './business/business-doc.engine';
import { runDataStudioOperation } from './data/data-studio.engine';
import { contrastRatio, runDesignSocialOperation } from './design/design-social.engine';
import { runDevTextOperation } from './dev/dev-text.engine';
import { runBarcodeOperation } from './utilities/barcode.engine';
import { runCalculatorOperation } from './utilities/calculator.engine';
import {
  decryptBytesAesGcm,
  encryptBytesAesGcm,
  runCryptoTextOperation,
} from './utilities/web-crypto.engine';

describe('Fluxen Universal Engines Suite', () => {
  it('runs DevText JSON, TypeScript, YAML, SQL, Regex, Base64, Markdown and UTM cleaner', () => {
    const jsonIn = '{"z":1,"a":"hola"}';
    expect(runDevTextOperation('json-sort-keys', jsonIn).text).toContain('"a": "hola"');
    expect(runDevTextOperation('json-to-typescript', jsonIn).text).toContain('export interface RootModel');
    expect(runDevTextOperation('yaml-json', jsonIn).text).toContain('a: hola');
    expect(runDevTextOperation('sql-formatter', 'select id from users where active=1').text).toContain('SELECT');
    expect(runDevTextOperation('base64', 'Fluxen').text).toBe('Rmx1eGVu');
    expect(runDevTextOperation('base64-decode', 'Rmx1eGVu').text).toBe('Fluxen');
    expect(runDevTextOperation('markdown-to-html', '# Hola\n\n**Local**').htmlPreview).toContain('<h1>Hola</h1>');
    expect(runDevTextOperation('url-cleaner', 'https://fluxen.dev/?utm_source=x&ok=1').text).toBe('https://fluxen.dev/?ok=1');
    expect(runDevTextOperation('slug-generator', 'Hola Mundo Ñandú 2026!').text).toBe('hola-mundo-nandu-2026');
  });

  it('runs Calculator engine across finance, math, units, CIDR, chmod and statistics', () => {
    const ci = runCalculatorOperation('compound-interest', { principal: 1000, monthly: 0, rate: 10, years: 2 });
    expect(ci.primaryValue).toContain('$');
    expect(runCalculatorOperation('temperature-converter', { value: 0, from: 'C' }).primaryValue).toContain('32 °F');
    expect(runCalculatorOperation('subnet-calculator', { ip: '192.168.1.10', cidr: 24 }).primaryValue).toContain('254');
    expect(runCalculatorOperation('chmod-calculator', { octal: '755' }).primaryValue).toBe('rwxr-xr-x');
    expect(runCalculatorOperation('roman-numerals', { n: 2026 }).primaryValue).toBe('MMXXVI');
    expect(runCalculatorOperation('prime-checker', { n: 97 }).primaryValue).toContain('Sí');
    expect(runCalculatorOperation('statistics-calculator', { dataset: '10, 20, 30' }).primaryValue).toBe('20');
  });

  it('generates QR, Wi-Fi QR, vCard QR and linear barcode SVGs', () => {
    expect(runBarcodeOperation('qr-generator', { input: 'https://fluxen.dev' }).svg).toContain('<svg');
    expect(runBarcodeOperation('wifi-qr', { ssid: 'TestNet', password: 'secret' }).payload).toContain('WIFI:T:WPA;S:TestNet');
    expect(runBarcodeOperation('ean-barcode', { input: '7701234567890' }).svg).toContain('<rect');
  });

  it('generates real PDF business documents via pdf-lib', async () => {
    const pdfBytes = await generateBusinessDocumentPdf({
      docType: 'invoice-generator',
      docNumber: 'INV-100',
      issueDate: '2026-12-10',
      currency: 'USD',
      issuerName: 'Fluxen Studio',
      issuerDetails: 'hola@fluxen.dev',
      clientName: 'ACME Corp',
      clientDetails: 'billing@acme.test',
      taxPercent: 19,
      discountPercent: 0,
      notes: 'Gracias',
      items: [{ description: 'Ingeniería', quantity: 5, unitPrice: 100 }],
    });
    expect(pdfBytes.byteLength).toBeGreaterThan(800);
    // Verify %PDF- header
    expect(String.fromCharCode(...pdfBytes.slice(0, 5))).toBe('%PDF-');
  });

  it('runs Design/Social colorimetry, WCAG contrast, gradients and social SVG presets', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21);
    expect(runDesignSocialOperation('palette-generator', { color1: '#2563eb' }).swatches?.length).toBe(6);
    expect(runDesignSocialOperation('instagram-post-image', { input: 'Fluxen' }).svgPreview).toContain('viewBox="0 0 1080 1080"');
  });

  it('runs Data Studio deduplication, cleaning, CSV-to-SQL and formula injection defense', () => {
    const csv = 'name,val\n=SUM(A1),10\nAlice,20\nAlice,20';
    const dedup = runDataStudioOperation('csv-duplicates', csv);
    expect(dedup.rows.length).toBe(2);
    expect(dedup.text).toContain("'=SUM(A1)");
    const sql = runDataStudioOperation('csv-to-sql', csv, { tableName: 'items' });
    expect(sql.text).toContain('INSERT INTO items');
  });

  it('runs WebCrypto AES-256-GCM round-trip, JWT HS256, TOTP and CSPRNG password', async () => {
    const secret = new TextEncoder().encode('Fluxen privacidad total');
    const enc = await encryptBytesAesGcm(secret, 'clave-maestra-2026');
    const dec = await decryptBytesAesGcm(enc, 'clave-maestra-2026');
    expect(new TextDecoder().decode(dec)).toBe('Fluxen privacidad total');

    const pw = await runCryptoTextOperation('password-generator', '', { length: 24, count: 1 });
    expect(pw.text.length).toBe(24);

    const jwt = await runCryptoTextOperation('jwt-generator', '{"sub":"u1"}', { secret: 's3cr3t' });
    expect(jwt.text.split('.').length).toBe(3);

    const totp = await runCryptoTextOperation('totp-generator', 'JBSWY3DPEHPK3PXP');
    expect(totp.text).toMatch(/\d{6}/);
  });

  it('executes composable text/CSV/JSON pipelines sequentially', () => {
    expect(canConnectSteps('csv', 'csv')).toBe(true);
    expect(canConnectSteps('csv', 'json')).toBe(false);
    const byId = (id: string) => ({ id, ...PIPELINE_OPERATIONS.find((o) => o.operationId === id)! });
    const run = executeTextPipeline('  b \na\n\nb ', [
      byId('trim-whitespace'),
      byId('remove-empty-lines'),
      byId('remove-duplicate-lines'),
      byId('sort-lines'),
    ]);
    expect(run.succeeded).toBe(true);
    expect(run.finalOutput).toBe('a\nb');
    expect(run.traces.length).toBe(4);
  });
});
