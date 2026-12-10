import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_SIZE_ANALYZER_DEFINITION: ToolDefinition = {
  "id": "pdf-size-analyzer",
  "name": "PDF Tamaño Analizador",
  "shortDescription": "PDF Tamaño Analizador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Tamaño Analizador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdf-lib",
  "operationId": "pdf-size-analyzer",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "pdf",
    "size",
    "analyzer",
    "pdf size analyzer",
    "pdf"
  ]
};

export const PDF_SIZE_ANALYZER_MANIFEST: FeatureManifest = {
  id: 'pdf-size-analyzer',
  title: "PDF Tamaño Analizador",
  shortDescription: "PDF Tamaño Analizador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-size-analyzer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-size-analyzer.component').then((m) => m.PdfSizeAnalyzerComponent),
};

export const PDF_SIZE_ANALYZER_FEATURE: FeatureEntry = {
  definition: PDF_SIZE_ANALYZER_DEFINITION,
  manifest: PDF_SIZE_ANALYZER_MANIFEST,
};
