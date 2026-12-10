import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Cuenta / Nota de Cobro",
  "docNumber": "BILL-1042",
  "issueDate": "2026-04-01",
  "extraMetaLabel": "Método de cobro",
  "extraMetaValue": "Efectivo / Tarjeta",
  "fromLabel": "Negocio",
  "fromName": "Taller & Servicios Locales",
  "fromDetails": "Tel: +1 555-0199",
  "toLabel": "Cliente",
  "toName": "Consumidor Final",
  "toDetails": "Mostrador",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 10,
  "kind": "priced-lines",
  "notes": "Documento simplificado de cobro directo.",
  "lines": [
    {
      "secondary": "ITEM-1",
      "description": "Mantenimiento preventivo",
      "quantity": 1,
      "unitPrice": 85
    },
    {
      "secondary": "ITEM-2",
      "description": "Repuesto estándar",
      "quantity": 2,
      "unitPrice": 17.5
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
