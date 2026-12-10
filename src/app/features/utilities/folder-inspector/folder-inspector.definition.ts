import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FOLDER_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "folder-inspector",
  "name": "Carpeta Resumen",
  "shortDescription": "Carpeta Resumen: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Carpeta Resumen: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "file-workspace",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "bin"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "file-inspector",
  "operationId": "folder-inspector",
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
    "folder",
    "inspector",
    "folder overview",
    "utilities"
  ]
};

export const FOLDER_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'folder-inspector',
  title: "Carpeta Resumen",
  shortDescription: "Carpeta Resumen: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'transformer',
  route: 'tool/folder-inspector',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./folder-inspector.component').then((m) => m.FolderInspectorComponent),
};

export const FOLDER_INSPECTOR_FEATURE: FeatureEntry = {
  definition: FOLDER_INSPECTOR_DEFINITION,
  manifest: FOLDER_INSPECTOR_MANIFEST,
};
