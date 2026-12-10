import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PURCHASE_ORDER_DEFINITION: ToolDefinition = {
  "id": "purchase-order",
  "name": "Purchase Order Generator",
  "shortDescription": "Purchase Order Generator Purchase orders to send to suppliers",
  "description": "Purchase Order Generator Purchase orders to send to suppliers",
  "category": "business",
  "icon": "fx-business",
  "archetype": "business-doc",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "business-doc",
  "operationId": "purchase-order",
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
    "purchase",
    "order",
    "purchase order generator",
    "business"
  ]
};

export const PURCHASE_ORDER_MANIFEST: FeatureManifest = {
  id: 'purchase-order',
  title: "Purchase Order Generator",
  shortDescription: "Purchase Order Generator Purchase orders to send to suppliers",
  category: 'business',
  experienceKind: 'generator',
  route: 'tool/purchase-order',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./purchase-order.component').then((m) => m.PurchaseOrderComponent),
};

export const PURCHASE_ORDER_FEATURE: FeatureEntry = {
  definition: PURCHASE_ORDER_DEFINITION,
  manifest: PURCHASE_ORDER_MANIFEST,
};
