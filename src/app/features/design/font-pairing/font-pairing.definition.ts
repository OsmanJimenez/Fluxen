import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FONT_PAIRING_DEFINITION: ToolDefinition = {
  "id": "font-pairing",
  "name": "Font Pairing",
  "shortDescription": "Font Pairing: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "description": "Font Pairing: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  "category": "design",
  "icon": "fx-design",
  "archetype": "generator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "design-social",
  "operationId": "font-pairing",
  "operationType": "generate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "font",
    "pairing",
    "font pairing",
    "design"
  ]
};

export const FONT_PAIRING_MANIFEST: FeatureManifest = {
  id: 'font-pairing',
  title: "Font Pairing",
  shortDescription: "Font Pairing: crea y ajusta estilos visuales, color y css con vista previa y exportación directa.",
  category: 'design',
  experienceKind: 'generator',
  route: 'tool/font-pairing',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./font-pairing.component').then((m) => m.FontPairingComponent),
};

export const FONT_PAIRING_FEATURE: FeatureEntry = {
  definition: FONT_PAIRING_DEFINITION,
  manifest: FONT_PAIRING_MANIFEST,
};
