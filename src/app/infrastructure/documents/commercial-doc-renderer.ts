export type CommercialDocKind =
  | 'priced-lines'
  | 'timesheet'
  | 'expense-report'
  | 'packing-slip';

export interface CommercialDocLine {
  readonly description: string;
  readonly secondary?: string; // SKU, Category, or Date
  readonly quantity: number; // qty or hours
  readonly unitPrice: number; // rate or expense amount (ignored in packing-slip)
  readonly shippedQuantity?: number; // packing-slip only
}

export interface CommercialDocPayload {
  readonly docTitle: string;
  readonly docNumber: string;
  readonly issueDate: string;
  readonly secondaryDateLabel?: string;
  readonly secondaryDate?: string;
  readonly extraMetaLabel?: string;
  readonly extraMetaValue?: string;
  readonly fromLabel: string;
  readonly fromName: string;
  readonly fromDetails: string;
  readonly toLabel: string;
  readonly toName: string;
  readonly toDetails: string;
  readonly currency: string;
  readonly discountPercent: number;
  readonly taxPercent: number;
  readonly isCredit?: boolean;
  readonly kind: CommercialDocKind;
  readonly notes: string;
  readonly lines: readonly CommercialDocLine[];
}

export interface CommercialDocTotals {
  readonly subtotal: number;
  readonly discountAmount: number;
  readonly taxableBase: number;
  readonly taxAmount: number;
  readonly total: number;
  readonly totalQuantity: number;
  readonly totalShipped: number;
}

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateCommercialTotals(payload: Pick<
  CommercialDocPayload,
  'lines' | 'discountPercent' | 'taxPercent' | 'kind' | 'isCredit'
>): CommercialDocTotals {
  const totalQuantity = roundMoney(
    payload.lines.reduce((acc, l) => acc + Math.max(0, Number(l.quantity) || 0), 0),
  );
  const totalShipped = roundMoney(
    payload.lines.reduce(
      (acc, l) => acc + Math.max(0, Number(l.shippedQuantity ?? l.quantity) || 0),
      0,
    ),
  );

  if (payload.kind === 'packing-slip') {
    return {
      subtotal: 0,
      discountAmount: 0,
      taxableBase: 0,
      taxAmount: 0,
      total: 0,
      totalQuantity,
      totalShipped,
    };
  }

  const rawSubtotal = payload.lines.reduce((acc, l) => {
    const qty = payload.kind === 'expense-report' ? 1 : Math.max(0, Number(l.quantity) || 0);
    const price = Math.max(0, Number(l.unitPrice) || 0);
    return acc + qty * price;
  }, 0);

  const subtotal = roundMoney(rawSubtotal);
  const discRate = Math.max(0, Math.min(100, Number(payload.discountPercent) || 0));
  const taxRate = Math.max(0, Math.min(100, Number(payload.taxPercent) || 0));

  const discountAmount = roundMoney(subtotal * (discRate / 100));
  const taxableBase = roundMoney(subtotal - discountAmount);
  const taxAmount = roundMoney(taxableBase * (taxRate / 100));
  const rawTotal = roundMoney(taxableBase + taxAmount);
  const sign = payload.isCredit ? -1 : 1;

  return {
    subtotal: roundMoney(subtotal * sign),
    discountAmount: roundMoney(discountAmount * sign),
    taxableBase: roundMoney(taxableBase * sign),
    taxAmount: roundMoney(taxAmount * sign),
    total: roundMoney(rawTotal * sign),
    totalQuantity,
    totalShipped,
  };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatMoney(amount: number, currency: string): string {
  const safeCurrency = currency.trim() || 'USD';
  try {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: safeCurrency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${safeCurrency} ${amount.toFixed(2)}`;
  }
}

export function buildPrintableCommercialHtml(payload: CommercialDocPayload): string {
  const totals = calculateCommercialTotals(payload);
  const showPrices = payload.kind !== 'packing-slip';

  let tableHeaders = '';
  let tableRows = '';

  if (payload.kind === 'packing-slip') {
    tableHeaders = '<th>SKU / Ref</th><th>Artículo</th><th>Pedido</th><th>Enviado</th>';
    tableRows = payload.lines
      .map(
        (l) =>
          `<tr><td>${escapeHtml(l.secondary ?? '')}</td><td>${escapeHtml(l.description)}</td><td>${l.quantity}</td><td>${l.shippedQuantity ?? l.quantity}</td></tr>`,
      )
      .join('');
  } else if (payload.kind === 'expense-report') {
    tableHeaders = '<th>Fecha / Categoría</th><th>Concepto</th><th>Importe</th>';
    tableRows = payload.lines
      .map(
        (l) =>
          `<tr><td>${escapeHtml(l.secondary ?? '')}</td><td>${escapeHtml(l.description)}</td><td>${escapeHtml(formatMoney(l.unitPrice, payload.currency))}</td></tr>`,
      )
      .join('');
  } else if (payload.kind === 'timesheet') {
    tableHeaders = '<th>Fecha</th><th>Tarea / Servicio</th><th>Horas</th><th>Tarifa/h</th><th>Importe</th>';
    tableRows = payload.lines
      .map(
        (l) =>
          `<tr><td>${escapeHtml(l.secondary ?? '')}</td><td>${escapeHtml(l.description)}</td><td>${l.quantity}</td><td>${escapeHtml(formatMoney(l.unitPrice, payload.currency))}</td><td>${escapeHtml(formatMoney(roundMoney(l.quantity * l.unitPrice), payload.currency))}</td></tr>`,
      )
      .join('');
  } else {
    tableHeaders = '<th>Ref / SKU</th><th>Descripción</th><th>Cant.</th><th>Precio unit.</th><th>Importe</th>';
    tableRows = payload.lines
      .map(
        (l) =>
          `<tr><td>${escapeHtml(l.secondary ?? '')}</td><td>${escapeHtml(l.description)}</td><td>${l.quantity}</td><td>${escapeHtml(formatMoney(l.unitPrice, payload.currency))}</td><td>${escapeHtml(formatMoney(roundMoney(l.quantity * l.unitPrice), payload.currency))}</td></tr>`,
      )
      .join('');
  }

  const totalsBlock = showPrices
    ? `<div class="totals">
        <div><span>Subtotal</span><strong>${escapeHtml(formatMoney(totals.subtotal, payload.currency))}</strong></div>
        ${payload.discountPercent > 0 ? `<div><span>Descuento (${payload.discountPercent}%)</span><strong>-${escapeHtml(formatMoney(Math.abs(totals.discountAmount), payload.currency))}</strong></div>` : ''}
        ${payload.taxPercent > 0 ? `<div><span>Impuesto (${payload.taxPercent}%)</span><strong>${escapeHtml(formatMoney(totals.taxAmount, payload.currency))}</strong></div>` : ''}
        <div class="grand"><span>Total</span><strong>${escapeHtml(formatMoney(totals.total, payload.currency))}</strong></div>
      </div>`
    : `<div class="totals">
        <div><span>Total unidades pedidas</span><strong>${totals.totalQuantity}</strong></div>
        <div class="grand"><span>Total unidades enviadas</span><strong>${totals.totalShipped}</strong></div>
      </div>`;

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(payload.docTitle)} ${escapeHtml(payload.docNumber)}</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; color: #0f172a; margin: 2rem auto; max-width: 820px; padding: 0 1.5rem; }
  header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 1rem; margin-bottom: 1.5rem; }
  h1 { margin: 0; font-size: 1.6rem; }
  .meta { text-align: right; font-size: 0.9rem; line-height: 1.5; }
  .parties { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; font-size: 0.9rem; }
  .parties h3 { margin: 0 0 0.35rem; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; }
  .parties p { margin: 0; white-space: pre-line; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; font-size: 0.9rem; }
  th, td { border-bottom: 1px solid #cbd5e1; padding: 0.55rem 0.6rem; text-align: left; }
  th { background: #f8fafc; font-weight: 600; }
  .totals { margin-left: auto; max-width: 300px; display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.92rem; }
  .totals > div { display: flex; justify-content: space-between; }
  .totals .grand { border-top: 2px solid #0f172a; padding-top: 0.45rem; font-size: 1.05rem; }
  .notes { margin-top: 1.75rem; padding-top: 1rem; border-top: 1px solid #e2e8f0; font-size: 0.85rem; color: #334155; white-space: pre-line; }
</style>
</head>
<body>
  <header>
    <div>
      <h1>${escapeHtml(payload.docTitle)}</h1>
      <div>#${escapeHtml(payload.docNumber)}</div>
    </div>
    <div class="meta">
      <div><strong>Fecha:</strong> ${escapeHtml(payload.issueDate)}</div>
      ${payload.secondaryDateLabel && payload.secondaryDate ? `<div><strong>${escapeHtml(payload.secondaryDateLabel)}:</strong> ${escapeHtml(payload.secondaryDate)}</div>` : ''}
      ${payload.extraMetaLabel && payload.extraMetaValue ? `<div><strong>${escapeHtml(payload.extraMetaLabel)}:</strong> ${escapeHtml(payload.extraMetaValue)}</div>` : ''}
    </div>
  </header>
  <section class="parties">
    <div>
      <h3>${escapeHtml(payload.fromLabel)}</h3>
      <strong>${escapeHtml(payload.fromName)}</strong>
      <p>${escapeHtml(payload.fromDetails)}</p>
    </div>
    <div>
      <h3>${escapeHtml(payload.toLabel)}</h3>
      <strong>${escapeHtml(payload.toName)}</strong>
      <p>${escapeHtml(payload.toDetails)}</p>
    </div>
  </section>
  <table>
    <thead><tr>${tableHeaders}</tr></thead>
    <tbody>${tableRows}</tbody>
  </table>
  ${totalsBlock}
  ${payload.notes.trim() ? `<section class="notes"><strong>Notas:</strong>\n${escapeHtml(payload.notes)}</section>` : ''}
</body>
</html>`;
}

export function printCommercialDocument(html: string): void {
  const win = window.open('', '_blank', 'noopener,noreferrer');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  win.print();
}
