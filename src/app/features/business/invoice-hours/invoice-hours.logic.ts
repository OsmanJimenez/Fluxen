import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Factura por Horas (Timesheet)",
  "docNumber": "TS-INV-2026-11",
  "issueDate": "2026-04-01",
  "secondaryDateLabel": "Vencimiento",
  "secondaryDate": "2026-04-15",
  "extraMetaLabel": "Proyecto / Sprint",
  "extraMetaValue": "Sprint 14 · Refactorización",
  "fromLabel": "Consultor / Freelancer",
  "fromName": "Desarrollador Independiente",
  "fromDetails": "hola@consultor.dev",
  "toLabel": "Cliente",
  "toName": "Tech Studio Inc.",
  "toDetails": "billing@techstudio.dev",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 0,
  "kind": "timesheet",
  "notes": "Horas registradas y aprobadas en seguimiento semanal.",
  "lines": [
    {
      "secondary": "2026-03-25",
      "description": "Diseño de contratos y pruebas unitarias",
      "quantity": 6.5,
      "unitPrice": 80
    },
    {
      "secondary": "2026-03-26",
      "description": "Optimización de rendimiento y bundle",
      "quantity": 4,
      "unitPrice": 80
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
