import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Nota de Crédito",
  "docNumber": "CN-2026-009",
  "issueDate": "2026-04-01",
  "extraMetaLabel": "Factura original / Motivo",
  "extraMetaValue": "Ref INV-2026-001 · Devolución parcial",
  "fromLabel": "Emisor",
  "fromName": "Estudio Digital Fluxen",
  "fromDetails": "facturacion@ejemplo.com",
  "toLabel": "Cliente",
  "toName": "Cliente Corporativo S.A.",
  "toDetails": "contacto@cliente.com",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 16,
  "isCredit": true,
  "kind": "priced-lines",
  "notes": "El saldo negativo se aplicará como abono a favor del cliente o reembolso bancario.",
  "lines": [
    {
      "secondary": "DEV-01",
      "description": "Ajuste por horas no consumidas",
      "quantity": 2,
      "unitPrice": 100
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
