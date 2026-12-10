import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Lista de Empaque (Packing Slip)",
  "docNumber": "PKG-2026-774",
  "issueDate": "2026-04-01",
  "extraMetaLabel": "Transportista / Bultos",
  "extraMetaValue": "Courier Express · 2 cajas (8.4 kg)",
  "fromLabel": "Remitente / Almacén",
  "fromName": "Centro de Despacho Fluxen",
  "fromDetails": "Bodega Norte · Muelle 2",
  "toLabel": "Destinatario de envío",
  "toName": "Cliente Destino",
  "toDetails": "Av. Entrega 789, Piso 3",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 0,
  "kind": "packing-slip",
  "notes": "Documento logístico de contenido sin precios ni importes monetarios.",
  "lines": [
    {
      "secondary": "SKU-A10",
      "description": "Teclado mecánico compacto",
      "quantity": 5,
      "unitPrice": 0,
      "shippedQuantity": 5
    },
    {
      "secondary": "SKU-B22",
      "description": "Cable USB-C trenzado 2m",
      "quantity": 10,
      "unitPrice": 0,
      "shippedQuantity": 8
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
