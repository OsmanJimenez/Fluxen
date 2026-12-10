import { FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const IMAGE_CROP_MANIFEST: FeatureManifest = {
  id: 'image-crop',
  title: 'Recortar imagen',
  shortDescription: 'Selecciona visualmente la región exacta de tu imagen con proporciones predefinidas y exporta sin pérdida.',
  category: 'images',
  experienceKind: 'editor',
  route: 'tool/image-crop',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./image-crop.component').then((m) => m.ImageCropComponent),
};
