import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocPayload,
  CommercialDocTotals,
} from '../../../infrastructure/documents/commercial-doc-renderer';

export const DEFAULT_PAYLOAD: CommercialDocPayload = {
  "docTitle": "Factura Proforma",
  "docNumber": "PF-2026-088",
  "issueDate": "2026-04-01",
  "secondaryDateLabel": "Vigencia proforma",
  "secondaryDate": "2026-04-20",
  "extraMetaLabel": "Incoterm / Aduana",
  "extraMetaValue": "FOB · Puerto Origen",
  "fromLabel": "Exportador / Vendedor",
  "fromName": "Comercializadora Global",
  "fromDetails": "Zona Franca Industrial",
  "toLabel": "Importador / Comprador",
  "toName": "Distribuidora Internacional",
  "toDetails": "Destino Aduanero",
  "currency": "USD",
  "discountPercent": 0,
  "taxPercent": 0,
  "kind": "priced-lines",
  "notes": "Documento preliminar sin validez fiscal definitiva. Uso exclusivo para trámites de importación o aprobación previa.",
  "lines": [
    {
      "secondary": "HS-8471",
      "description": "Módulo de hardware industrial (Lote A)",
      "quantity": 10,
      "unitPrice": 120
    },
    {
      "secondary": "HS-8504",
      "description": "Fuente regulada certificada",
      "quantity": 10,
      "unitPrice": 35
    }
  ]
};

export function computeDocumentSummary(payload: CommercialDocPayload = DEFAULT_PAYLOAD): CommercialDocTotals {
  return calculateCommercialTotals(payload);
}

export function renderDocumentHtml(payload: CommercialDocPayload = DEFAULT_PAYLOAD): string {
  return buildPrintableCommercialHtml(payload);
}
