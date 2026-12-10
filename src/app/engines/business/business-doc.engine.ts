import { PDFDocument, StandardFonts, rgb } from '@cantoo/pdf-lib';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface BusinessLineItem {
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: number;
}

export interface BusinessDocumentInput {
  readonly docType: string;
  readonly docNumber: string;
  readonly issueDate: string;
  readonly currency: string;
  readonly issuerName: string;
  readonly issuerDetails: string;
  readonly clientName: string;
  readonly clientDetails: string;
  readonly taxPercent: number;
  readonly discountPercent: number;
  readonly notes: string;
  readonly items: readonly BusinessLineItem[];
}

const DOC_TITLES: Record<string, string> = {
  'invoice-generator': 'FACTURA COMERCIAL',
  'receipt-generator': 'RECIBO DE PAGO',
  'quote-generator': 'COTIZACIÓN / PRESUPUESTO',
  'bill-generator': 'CUENTA DE COBRO',
  'expense-report': 'INFORME DE GASTOS',
  'packing-slip': 'LISTA DE EMPAQUE',
  'invoice-hours': 'FACTURA POR HORAS',
  'purchase-order': 'ORDEN DE COMPRA',
  'proforma-invoice': 'FACTURA PROFORMA',
  'credit-note': 'NOTA CRÉDITO',
};

export async function generateBusinessDocumentPdf(input: BusinessDocumentInput): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]); // A4
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const title = DOC_TITLES[input.docType] ?? 'DOCUMENTO COMERCIAL';
  const cur = input.currency || 'USD';
  let y = 790;

  page.drawText(title, { x: 48, y, size: 20, font: bold, color: rgb(0.08, 0.24, 0.55) });
  page.drawText(`N.º ${input.docNumber}`, { x: 430, y: y + 4, size: 11, font: bold, color: rgb(0.15, 0.15, 0.15) });
  page.drawText(`Fecha: ${input.issueDate}`, { x: 430, y: y - 12, size: 10, font, color: rgb(0.35, 0.35, 0.35) });

  y -= 48;
  page.drawText('DE:', { x: 48, y, size: 9, font: bold, color: rgb(0.4, 0.4, 0.4) });
  page.drawText('PARA:', { x: 310, y, size: 9, font: bold, color: rgb(0.4, 0.4, 0.4) });
  y -= 16;
  page.drawText(input.issuerName || 'Emisor', { x: 48, y, size: 11, font: bold });
  page.drawText(input.clientName || 'Cliente', { x: 310, y, size: 11, font: bold });
  y -= 15;
  page.drawText((input.issuerDetails || '').slice(0, 60), { x: 48, y, size: 9, font, color: rgb(0.3, 0.3, 0.3) });
  page.drawText((input.clientDetails || '').slice(0, 60), { x: 310, y, size: 9, font, color: rgb(0.3, 0.3, 0.3) });

  y -= 36;
  page.drawRectangle({ x: 48, y: y - 6, width: 499, height: 22, color: rgb(0.94, 0.96, 0.99) });
  page.drawText('Descripción', { x: 56, y, size: 9.5, font: bold });
  page.drawText('Cant.', { x: 335, y, size: 9.5, font: bold });
  page.drawText('Precio Unit.', { x: 390, y, size: 9.5, font: bold });
  page.drawText('Total', { x: 480, y, size: 9.5, font: bold });
  y -= 24;

  let subtotal = 0;
  for (const item of input.items) {
    const lineTotal = item.quantity * item.unitPrice;
    subtotal += lineTotal;
    page.drawText((item.description || 'Concepto').slice(0, 50), { x: 56, y, size: 9.5, font });
    page.drawText(String(item.quantity), { x: 340, y, size: 9.5, font });
    page.drawText(`${cur} ${item.unitPrice.toFixed(2)}`, { x: 390, y, size: 9.5, font });
    page.drawText(`${cur} ${lineTotal.toFixed(2)}`, { x: 480, y, size: 9.5, font });
    y -= 20;
    if (y < 140) break;
  }

  const discount = (subtotal * Math.max(0, input.discountPercent)) / 100;
  const taxable = Math.max(0, subtotal - discount);
  const tax = (taxable * Math.max(0, input.taxPercent)) / 100;
  const total = taxable + tax;

  y -= 16;
  page.drawLine({ start: { x: 340, y: y + 12 }, end: { x: 547, y: y + 12 }, thickness: 0.75, color: rgb(0.8, 0.8, 0.8) });
  page.drawText(`Subtotal: ${cur} ${subtotal.toFixed(2)}`, { x: 390, y, size: 10, font });
  y -= 16;
  if (discount > 0) {
    page.drawText(`Descuento (${input.discountPercent}%): -${cur} ${discount.toFixed(2)}`, { x: 390, y, size: 10, font });
    y -= 16;
  }
  page.drawText(`Impuesto (${input.taxPercent}%): ${cur} ${tax.toFixed(2)}`, { x: 390, y, size: 10, font });
  y -= 20;
  page.drawText(`TOTAL: ${cur} ${total.toFixed(2)}`, { x: 390, y, size: 13, font: bold, color: rgb(0.08, 0.24, 0.55) });

  if (input.notes) {
    page.drawText(`Notas: ${input.notes.slice(0, 95)}`, { x: 48, y: 80, size: 9, font, color: rgb(0.35, 0.35, 0.35) });
  }
  page.drawText('Documento comercial generado localmente con Fluxen. No constituye facturación electrónica fiscal autorizada.', {
    x: 48,
    y: 44,
    size: 8,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });

  return pdf.save();
}

export class BusinessDocEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Generando documento PDF...' });
    const rawItems = (context.params['items'] as BusinessLineItem[] | undefined) ?? [
      { description: 'Servicio profesional de consultoría', quantity: 10, unitPrice: 85 },
    ];
    const input: BusinessDocumentInput = {
      docType: operationId,
      docNumber: String(context.params['docNumber'] ?? '2026-001'),
      issueDate: String(context.params['issueDate'] ?? new Date().toISOString().slice(0, 10)),
      currency: String(context.params['currency'] ?? 'USD'),
      issuerName: String(context.params['issuerName'] ?? 'Fluxen Studio'),
      issuerDetails: String(context.params['issuerDetails'] ?? 'contacto@fluxen.dev'),
      clientName: String(context.params['clientName'] ?? 'Cliente Ejemplo S.A.'),
      clientDetails: String(context.params['clientDetails'] ?? 'cliente@ejemplo.com'),
      taxPercent: Number(context.params['taxPercent'] ?? 19),
      discountPercent: Number(context.params['discountPercent'] ?? 0),
      notes: String(context.params['notes'] ?? 'Pago a 15 días calendario.'),
      items: rawItems,
    };

    const bytes = await generateBusinessDocumentPdf(input);
    return {
      outputs: [
        {
          blob: new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' }),
          fileName: `${operationId}-${input.docNumber}.pdf`,
          mimeType: 'application/pdf',
        },
      ],
      summary: { Documento: input.docNumber, Conceptos: input.items.length },
      warnings: ['Este documento es comercial/informativo y no sustituye facturación electrónica fiscal autorizada.'],
    };
  }
}
