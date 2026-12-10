import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Recibo de Pago",
  "docNumber": "REC-2026-305",
  "issueDate": "2026-04-01",
  "extraMetaLabel": "Método y Referencia",
  "extraMetaValue": "Transferencia · Ref #884920",
  "fromLabel": "Recibido por",
  "fromName": "Servicios Profesionales Fluxen",
  "fromDetails": "tesoreria@ejemplo.com",
  "toLabel": "Pagado por",
  "toName": "Cliente Verificado",
  "toDetails": "ID Cliente: CLI-091",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 0,
  "kind": "priced-lines",
  "notes": "Pago recibido a entera satisfacción. Saldo pendiente: $0.00.",
  "lines": [
    {
      "secondary": "INV-001",
      "description": "Liquidación de factura INV-2026-001",
      "quantity": 1,
      "unitPrice": 650
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
