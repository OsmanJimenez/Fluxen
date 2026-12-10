import { FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_ROTATE_MANIFEST: FeatureManifest = {
  id: 'image-rotate',
  title: 'Rotar y voltear imagen',
  shortDescription: 'Gira en incrementos de 90° o voltea horizontal/verticalmente con vista previa instantánea.',
  category: 'images',
  experienceKind: 'transformer',
  route: 'tool/image-rotate',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./image-rotate.component').then((m) => m.ImageRotateComponent),
};
