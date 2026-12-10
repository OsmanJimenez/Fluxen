import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DICE_ROLLER_DEFINITION: ToolDefinition = {
  "id": "dice-roller",
  "name": "Dice Roller & Coin Flip",
  "shortDescription": "Dice Roller & Coin Flip Roll any dice (d4–d100) or flip a coin",
  "description": "Dice Roller & Coin Flip Roll any dice (d4–d100) or flip a coin",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "dice-roller",
  "operationType": "calculate",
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
    "dice",
    "roller",
    "dice roller & coin flip",
    "utilities"
  ]
};

export const DICE_ROLLER_MANIFEST: FeatureManifest = {
  id: 'dice-roller',
  title: "Dice Roller & Coin Flip",
  shortDescription: "Dice Roller & Coin Flip Roll any dice (d4–d100) or flip a coin",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/dice-roller',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./dice-roller.component').then((m) => m.DiceRollerComponent),
};

export const DICE_ROLLER_FEATURE: FeatureEntry = {
  definition: DICE_ROLLER_DEFINITION,
  manifest: DICE_ROLLER_MANIFEST,
};
