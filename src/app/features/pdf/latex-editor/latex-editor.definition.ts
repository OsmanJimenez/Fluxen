import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LATEX_EDITOR_DEFINITION: ToolDefinition = {
  "id": "latex-editor",
  "name": "Editor LaTeX",
  "shortDescription": "Edita fórmulas y documentos LaTeX con vista previa en vivo.",
  "description": "Edita fórmulas y documentos LaTeX con vista previa en vivo.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "pdf-lib",
  "operationId": "latex-editor",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "latex",
    "editor",
    "latex editor",
    "pdf"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const LATEX_EDITOR_MANIFEST: FeatureManifest = {
  id: 'latex-editor',
  title: "Editor LaTeX",
  shortDescription: "Edita fórmulas y documentos LaTeX con vista previa en vivo.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/latex-editor',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./latex-editor.component').then((m) => m.LatexEditorComponent),
};

export const LATEX_EDITOR_FEATURE: FeatureEntry = {
  definition: LATEX_EDITOR_DEFINITION,
  manifest: LATEX_EDITOR_MANIFEST,
};
