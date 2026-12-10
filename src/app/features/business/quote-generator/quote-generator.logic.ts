import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Cotización / Presupuesto",
  "docNumber": "QT-2026-014",
  "issueDate": "2026-04-01",
  "secondaryDateLabel": "Válida hasta",
  "secondaryDate": "2026-05-01",
  "extraMetaLabel": "Tiempo de entrega estimado",
  "extraMetaValue": "3 semanas",
  "fromLabel": "Proveedor",
  "fromName": "Consultora Fluxen",
  "fromDetails": "proyectos@ejemplo.com",
  "toLabel": "Prospecto / Cliente",
  "toName": "Empresa Destino",
  "toDetails": "Atención: Dirección de Compras",
  "currency": "USD",
  "discountPercent": 10,
  "taxPercent": 16,
  "kind": "priced-lines",
  "notes": "Este presupuesto tiene una validez de 30 días calendario. Requiere 50% de anticipo al aprobarse.",
  "lines": [
    {
      "secondary": "FASE-1",
      "description": "Descubrimiento y prototipado UI/UX",
      "quantity": 1,
      "unitPrice": 900
    },
    {
      "secondary": "FASE-2",
      "description": "Implementación y pruebas E2E",
      "quantity": 1,
      "unitPrice": 1100
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
