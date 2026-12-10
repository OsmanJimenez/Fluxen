import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_MERGE_DEFINITION: ToolDefinition = {
  "id": "pdf-merge",
  "name": "Unir y organizar PDF",
  "shortDescription": "Combina PDFs visualizando miniaturas, reordenando documentos o páginas, rotando y excluyendo.",
  "description": "Organiza visualmente varios PDF por documentos o por páginas individuales sin rasterizar el contenido original.",
  "category": "pdf",
  "icon": "fx-pdf",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 50,
  "engineId": "pdf-lib",
  "operationId": "merge",
  "operationType": "pack",
  "fidelity": "lossless",
  "limitations": [
    "Los PDF protegidos con contraseña deben desbloquearse antes de procesarlos."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "outputName",
      "label": "Nombre del PDF resultante",
      "type": "text",
      "defaultValue": "documento-unido.pdf",
      "placeholder": "documento-unido.pdf"
    }
  ],
  "keywords": [
    "unir",
    "combinar",
    "organizar",
    "reordenar",
    "merge",
    "pdf",
    "ilovepdf"
  ]
};

export const PDF_MERGE_MANIFEST: FeatureManifest = {
  id: 'pdf-merge',
  title: "Unir y organizar PDF",
  shortDescription: "Combina PDFs visualizando miniaturas, reordenando documentos o páginas, rotando y excluyendo.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-merge',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-merge.component').then((m) => m.PdfMergeComponent),
};

export const PDF_MERGE_FEATURE: FeatureEntry = {
  definition: PDF_MERGE_DEFINITION,
  manifest: PDF_MERGE_MANIFEST,
};
