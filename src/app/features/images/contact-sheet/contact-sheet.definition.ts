import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CONTACT_SHEET_DEFINITION: ToolDefinition = {
  "id": "contact-sheet",
  "name": "Contact Sheet",
  "shortDescription": "Contact Sheet: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Contact Sheet: procesa y transforma imágenes con vista previa y exportación directa.",
  "category": "images",
  "icon": "fx-image",
  "archetype": "file-workspace",
  "inputFormats": [
    "png",
    "jpg",
    "webp"
  ],
  "acceptAttribute": ".png,.jpg,.jpeg,.webp,.avif,.bmp,.gif,.svg,image/*",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "native-canvas",
  "operationId": "contact-sheet",
  "operationType": "transform",
  "fidelity": "lossy",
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
    "contact",
    "sheet",
    "contact sheet",
    "images"
  ]
};

export const CONTACT_SHEET_MANIFEST: FeatureManifest = {
  id: 'contact-sheet',
  title: "Contact Sheet",
  shortDescription: "Contact Sheet: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/contact-sheet',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./contact-sheet.component').then((m) => m.ContactSheetComponent),
};

export const CONTACT_SHEET_FEATURE: FeatureEntry = {
  definition: CONTACT_SHEET_DEFINITION,
  manifest: CONTACT_SHEET_MANIFEST,
};
