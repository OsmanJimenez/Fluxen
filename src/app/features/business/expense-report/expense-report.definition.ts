import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXPENSE_REPORT_DEFINITION: ToolDefinition = {
  "id": "expense-report",
  "name": "Reporte de gastos",
  "shortDescription": "Reporte de gastos: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "description": "Reporte de gastos: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  "category": "business",
  "icon": "fx-business",
  "archetype": "business-doc",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "business-doc",
  "operationId": "expense-report",
  "operationType": "generate",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "expense",
    "report",
    "expense report",
    "business"
  ]
};

export const EXPENSE_REPORT_MANIFEST: FeatureManifest = {
  id: 'expense-report',
  title: "Reporte de gastos",
  shortDescription: "Reporte de gastos: genera documentos comerciales y métricas de negocio con vista previa y exportación directa.",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/expense-report',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./expense-report.component').then((m) => m.ExpenseReportComponent),
};

export const EXPENSE_REPORT_FEATURE: FeatureEntry = {
  definition: EXPENSE_REPORT_DEFINITION,
  manifest: EXPENSE_REPORT_MANIFEST,
};
