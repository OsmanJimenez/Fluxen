import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Factura Comercial",
  "docNumber": "INV-2026-001",
  "issueDate": "2026-04-01",
  "secondaryDateLabel": "Fecha de vencimiento",
  "secondaryDate": "2026-04-30",
  "extraMetaLabel": "Condición de pago",
  "extraMetaValue": "Neto 30 días",
  "fromLabel": "Emisor",
  "fromName": "Estudio Digital Fluxen",
  "fromDetails": "Av. Principal 123\nNIF: B12345678\nfacturacion@ejemplo.com",
  "toLabel": "Cliente",
  "toName": "Cliente Corporativo S.A.",
  "toDetails": "Calle Comercio 45\ncontacto@cliente.com",
  "currency": "USD",
  "discountPercent": 5,
  "taxPercent": 16,
  "kind": "priced-lines",
  "notes": "Gracias por su confianza. Realizar transferencia a la cuenta indicada en el contrato.",
  "lines": [
    {
      "secondary": "SRV-01",
      "description": "Desarrollo de arquitectura frontend Angular",
      "quantity": 1,
      "unitPrice": 1800
    },
    {
      "secondary": "SRV-02",
      "description": "Auditoría de accesibilidad WCAG 2.2 AA",
      "quantity": 2,
      "unitPrice": 350
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
