import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_REMOVE_METADATA_DEFINITION: ToolDefinition = {
  "id": "pdf-remove-metadata",
  "name": "Eliminar PDF Metadata",
  "shortDescription": "Eliminar PDF Metadata: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "Eliminar PDF Metadata: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdf-lib",
  "operationId": "pdf-remove-metadata",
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
    "pdf",
    "remove",
    "metadata",
    "remove pdf metadata",
    "pdf"
  ]
};

export const PDF_REMOVE_METADATA_MANIFEST: FeatureManifest = {
  id: 'pdf-remove-metadata',
  title: "Eliminar PDF Metadata",
  shortDescription: "Eliminar PDF Metadata: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-remove-metadata',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-remove-metadata.component').then((m) => m.PdfRemoveMetadataComponent),
};

export const PDF_REMOVE_METADATA_FEATURE: FeatureEntry = {
  definition: PDF_REMOVE_METADATA_DEFINITION,
  manifest: PDF_REMOVE_METADATA_MANIFEST,
};
