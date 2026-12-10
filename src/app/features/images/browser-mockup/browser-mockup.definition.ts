import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BROWSER_MOCKUP_DEFINITION: ToolDefinition = {
  "id": "browser-mockup",
  "name": "Browser Mockup",
  "shortDescription": "Browser Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
  "description": "Browser Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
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
  "operationId": "browser-mockup",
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
    "browser",
    "mockup",
    "browser mockup",
    "images"
  ]
};

export const BROWSER_MOCKUP_MANIFEST: FeatureManifest = {
  id: 'browser-mockup',
  title: "Browser Mockup",
  shortDescription: "Browser Mockup: procesa y transforma imágenes con vista previa y exportación directa.",
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/browser-mockup',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./browser-mockup.component').then((m) => m.BrowserMockupComponent),
};

export const BROWSER_MOCKUP_FEATURE: FeatureEntry = {
  definition: BROWSER_MOCKUP_DEFINITION,
  manifest: BROWSER_MOCKUP_MANIFEST,
};
