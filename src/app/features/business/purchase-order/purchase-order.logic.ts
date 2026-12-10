import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Orden de Compra (PO)",
  "docNumber": "PO-2026-512",
  "issueDate": "2026-04-01",
  "secondaryDateLabel": "Fecha de entrega requerida",
  "secondaryDate": "2026-04-15",
  "extraMetaLabel": "Dirección de envío",
  "extraMetaValue": "Almacén Central · Puerta 4",
  "fromLabel": "Comprador",
  "fromName": "Departamento de Compras",
  "fromDetails": "compras@miempresa.com",
  "toLabel": "Proveedor",
  "toName": "Suministros Industriales Ltda.",
  "toDetails": "ventas@proveedor.com",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 16,
  "kind": "priced-lines",
  "notes": "Incluir el número de Orden de Compra (PO) en la factura y guía de remisión.",
  "lines": [
    {
      "secondary": "SKU-401",
      "description": "Monitor profesional 27\" 4K",
      "quantity": 3,
      "unitPrice": 400
    },
    {
      "secondary": "SKU-402",
      "description": "Dock USB-C Thunderbolt",
      "quantity": 3,
      "unitPrice": 150
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
