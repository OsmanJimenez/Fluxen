import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ZIP_CREATE_DEFINITION: ToolDefinition = {
  "id": "zip-create",
  "name": "Crear ZIP",
  "shortDescription": "Empaqueta múltiples archivos en un único archivo ZIP con nivel configurable.",
  "description": "Comprime cualquier conjunto de archivos localmente en un contenedor ZIP estándar.",
  "category": "archives",
  "icon": "fx-archive",
  "inputFormats": [
    "*"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "zip"
  ],
  "minFiles": 1,
  "maxFiles": 200,
  "engineId": "zip-js",
  "operationId": "create-zip",
  "operationType": "pack",
  "fidelity": "lossless",
  "limitations": [
    "Archivos ya comprimidos (JPG, MP4, ZIP) muestran poca reducción adicional."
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
      "key": "archiveName",
      "label": "Nombre del archivo ZIP",
      "type": "text",
      "defaultValue": "fluxen-archivo.zip",
      "placeholder": "archivo.zip"
    },
    {
      "key": "level",
      "label": "Nivel de compresión (0 = almacenar, 9 = máximo)",
      "type": "range",
      "defaultValue": 6,
      "min": 0,
      "max": 9,
      "step": 1
    }
  ],
  "keywords": [
    "zip",
    "comprimir",
    "empaquetar",
    "archivo",
    "comprimido"
  ]
};

export const ZIP_CREATE_MANIFEST: FeatureManifest = {
  id: 'zip-create',
  title: "Crear ZIP",
  shortDescription: "Empaqueta múltiples archivos en un único archivo ZIP con nivel configurable.",
  category: 'archives',
  experienceKind: 'transformer',
  route: 'tool/zip-create',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./zip-create.component').then((m) => m.ZipCreateComponent),
};

export const ZIP_CREATE_FEATURE: FeatureEntry = {
  definition: ZIP_CREATE_DEFINITION,
  manifest: ZIP_CREATE_MANIFEST,
};
