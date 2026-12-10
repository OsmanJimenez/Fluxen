import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FILE_INSPECT_DEFINITION: ToolDefinition = {
  "id": "file-inspect",
  "name": "Inspector de archivos",
  "shortDescription": "Detecta el formato real por firma binaria, MIME y cabecera hexadecimal.",
  "description": "Detecta el formato real por firma binaria, MIME y cabecera hexadecimal.",
  "category": "utilities",
  "icon": "fx-utility",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "json"
  ],
  "minFiles": 1,
  "maxFiles": 25,
  "engineId": "file-inspector",
  "operationId": "inspect",
  "operationType": "inspect",
  "fidelity": "lossless",
  "limitations": [
    "La detección profunda de códecs internos depende de los encabezados del contenedor."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [],
  "keywords": [
    "inspección de archivos",
    "inspeccionar",
    "magic bytes",
    "formato",
    "extension",
    "mime",
    "hex",
    "metadatos"
  ]
};

export const FILE_INSPECT_MANIFEST: FeatureManifest = {
  id: 'file-inspect',
  title: "Inspector de archivos",
  shortDescription: "Detecta el formato real por firma binaria, MIME y cabecera hexadecimal.",
  category: 'utilities',
  experienceKind: 'inspector',
  route: 'tool/file-inspect',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./file-inspect.component').then((m) => m.FileInspectComponent),
};

export const FILE_INSPECT_FEATURE: FeatureEntry = {
  definition: FILE_INSPECT_DEFINITION,
  manifest: FILE_INSPECT_MANIFEST,
};
