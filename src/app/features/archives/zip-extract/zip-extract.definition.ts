import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ZIP_EXTRACT_DEFINITION: ToolDefinition = {
  "id": "zip-extract",
  "name": "Explorar y extraer ZIP",
  "shortDescription": "Inspecciona el contenido de un ZIP, selecciona archivos concretos y continúa procesándolos.",
  "description": "Explora la estructura de un archivo ZIP sin descomprimir todo en memoria, protege contra Zip-Slip y extrae solo lo que necesites.",
  "category": "archives",
  "icon": "fx-archive",
  "inputFormats": [
    "zip"
  ],
  "acceptAttribute": ".zip,application/zip",
  "outputFormats": [
    "*"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "zip-js",
  "operationId": "extract-zip",
  "operationType": "extract",
  "fidelity": "lossless",
  "limitations": [
    "Límite de seguridad anti bombas de descompresión: 500 archivos o 512 MB por operación.",
    "Solo admite archivos ZIP estándar."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "zip",
    "extraer",
    "descomprimir",
    "abrir",
    "abrir zip",
    "explorar",
    "unzip"
  ]
};

export const ZIP_EXTRACT_MANIFEST: FeatureManifest = {
  id: 'zip-extract',
  title: "Explorar y extraer ZIP",
  shortDescription: "Inspecciona el contenido de un ZIP, selecciona archivos concretos y continúa procesándolos.",
  category: 'archives',
  experienceKind: 'transformer',
  route: 'tool/zip-extract',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./zip-extract.component').then((m) => m.ZipExtractComponent),
};

export const ZIP_EXTRACT_FEATURE: FeatureEntry = {
  definition: ZIP_EXTRACT_DEFINITION,
  manifest: ZIP_EXTRACT_MANIFEST,
};
