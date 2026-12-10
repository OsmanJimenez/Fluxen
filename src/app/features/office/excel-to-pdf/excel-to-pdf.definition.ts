import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXCEL_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "excel-to-pdf",
  "name": "Excel (XLSX) a PDF",
  "shortDescription": "Exporta hojas de cálculo XLSX a tablas paginadas en PDF apaisado.",
  "description": "Lee hojas y celdas de libros Excel (.xlsx) y las presenta como tablas limpias en PDF.",
  "category": "office",
  "icon": "fx-office",
  "inputFormats": [
    "xlsx"
  ],
  "acceptAttribute": ".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 10,
  "engineId": "ooxml-pdf",
  "operationId": "xlsx-to-pdf",
  "operationType": "convert",
  "fidelity": "structural",
  "qualityLossWarning": "Reconstrucción estructural local: exporta hojas y valores calculados en formato tabular; gráficos, celdas combinadas complejas y estilos condicionales no se renderizan.",
  "limitations": [
    "Solo admite formato .xlsx (OpenXML)."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "excel",
    "xlsx",
    "hoja de calculo",
    "tabla",
    "pdf",
    "office"
  ]
};

export const EXCEL_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'excel-to-pdf',
  title: "Excel (XLSX) a PDF",
  shortDescription: "Exporta hojas de cálculo XLSX a tablas paginadas en PDF apaisado.",
  category: 'office',
  experienceKind: 'transformer',
  route: 'tool/excel-to-pdf',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./excel-to-pdf.component').then((m) => m.ExcelToPdfComponent),
};

export const EXCEL_TO_PDF_FEATURE: FeatureEntry = {
  definition: EXCEL_TO_PDF_DEFINITION,
  manifest: EXCEL_TO_PDF_MANIFEST,
};
