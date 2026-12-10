import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Reporte de Gastos",
  "docNumber": "EXP-2026-04",
  "issueDate": "2026-04-01",
  "extraMetaLabel": "Periodo / Centro de costos",
  "extraMetaValue": "Marzo 2026 · Ingeniería",
  "fromLabel": "Empleado / Solicitante",
  "fromName": "Ana Martínez",
  "fromDetails": "ID: EMP-204 · Ingeniería",
  "toLabel": "Aprobación / Finanzas",
  "toName": "Departamento de Contabilidad",
  "toDetails": "reembolsos@empresa.com",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 0,
  "kind": "expense-report",
  "notes": "Adjuntar comprobantes físicos o digitales de cada gasto listado para autorización de reembolso.",
  "lines": [
    {
      "secondary": "2026-03-14 · Transporte",
      "description": "Traslado aeropuerto - oficina cliente",
      "quantity": 1,
      "unitPrice": 48.5
    },
    {
      "secondary": "2026-03-15 · Alimentación",
      "description": "Almuerzo de trabajo con equipo técnico",
      "quantity": 1,
      "unitPrice": 64.25
    },
    {
      "secondary": "2026-03-16 · Software",
      "description": "Licencia mensual herramienta pruebas",
      "quantity": 1,
      "unitPrice": 29
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
