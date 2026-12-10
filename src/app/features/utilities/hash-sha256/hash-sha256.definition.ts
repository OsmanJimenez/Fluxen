import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const HASH_SHA256_DEFINITION: ToolDefinition = {
  "id": "hash-sha256",
  "name": "Cálculo SHA-256",
  "shortDescription": "Calcula huellas criptográficas SHA-256, SHA-512 y SHA-1 y verifica integridad.",
  "description": "Genera hashes criptográficos mediante Web Crypto API nativa con verificación directa contra un hash esperado.",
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
  "maxFiles": 50,
  "engineId": "web-crypto",
  "operationId": "hash",
  "operationType": "inspect",
  "fidelity": "lossless",
  "limitations": [
    "Web Crypto API requiere contexto seguro (HTTPS o localhost)."
  ],
  "requiredCapabilities": [
    "webCrypto"
  ],
  "offlineCapable": true,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "availability": "available",
  "featured": true,
  "parameters": [
    {
      "key": "algorithm",
      "label": "Algoritmo",
      "type": "select",
      "defaultValue": "SHA-256",
      "options": [
        {
          "value": "SHA-256",
          "label": "SHA-256 (Recomendado)"
        },
        {
          "value": "SHA-512",
          "label": "SHA-512"
        },
        {
          "value": "SHA-384",
          "label": "SHA-384"
        },
        {
          "value": "SHA-1",
          "label": "SHA-1 (Compatibilidad)"
        }
      ]
    },
    {
      "key": "expectedHash",
      "label": "Hash esperado (opcional, para verificación)",
      "type": "text",
      "defaultValue": "",
      "placeholder": "Pega aquí un hash hexadecimal para comparar..."
    }
  ],
  "keywords": [
    "sha256",
    "sha-256",
    "hash",
    "checksum",
    "integridad",
    "verificar",
    "crypto"
  ]
};

export const HASH_SHA256_MANIFEST: FeatureManifest = {
  id: 'hash-sha256',
  title: "Cálculo SHA-256",
  shortDescription: "Calcula huellas criptográficas SHA-256, SHA-512 y SHA-1 y verifica integridad.",
  category: 'utilities',
  experienceKind: 'inspector',
  route: 'tool/hash-sha256',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./hash-sha256.component').then((m) => m.HashSha256Component),
};

export const HASH_SHA256_FEATURE: FeatureEntry = {
  definition: HASH_SHA256_DEFINITION,
  manifest: HASH_SHA256_MANIFEST,
};
