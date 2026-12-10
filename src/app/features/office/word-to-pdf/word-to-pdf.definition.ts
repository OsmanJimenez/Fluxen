import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WORD_TO_PDF_DEFINITION: ToolDefinition = {
  "id": "word-to-pdf",
  "name": "Word (DOCX) a PDF",
  "shortDescription": "Reconstrucción estructural local de documentos DOCX a PDF con vista previa inmediata.",
  "description": "Extrae párrafos y texto estructurado de archivos .docx para generar un PDF paginado localmente.",
  "category": "office",
  "icon": "fx-office",
  "inputFormats": [
    "docx"
  ],
  "acceptAttribute": ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 10,
  "engineId": "ooxml-pdf",
  "operationId": "docx-to-pdf",
  "operationType": "convert",
  "fidelity": "structural",
  "qualityLossWarning": "Reconstrucción estructural local: preserva texto y párrafos. Imágenes incrustadas, encabezados complejos, gráficos y fuentes propietarias de Word requieren LibreOffice WASM (bloqueado en GitHub Pages por COOP/COEP y >150 MB).",
  "limitations": [
    "Solo admite formato .docx (OpenXML)."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "fontSize",
      "label": "Tamaño de fuente base (pt)",
      "type": "number",
      "defaultValue": 11,
      "min": 8,
      "max": 18,
      "step": 1
    }
  ],
  "keywords": [
    "word",
    "docx",
    "pdf",
    "documento",
    "office",
    "convertir"
  ]
};

export const WORD_TO_PDF_MANIFEST: FeatureManifest = {
  id: 'word-to-pdf',
  title: "Word (DOCX) a PDF",
  shortDescription: "Reconstrucción estructural local de documentos DOCX a PDF con vista previa inmediata.",
  category: 'office',
  experienceKind: 'transformer',
  route: 'tool/word-to-pdf',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./word-to-pdf.component').then((m) => m.WordToPdfComponent),
};

export const WORD_TO_PDF_FEATURE: FeatureEntry = {
  definition: WORD_TO_PDF_DEFINITION,
  manifest: WORD_TO_PDF_MANIFEST,
};
