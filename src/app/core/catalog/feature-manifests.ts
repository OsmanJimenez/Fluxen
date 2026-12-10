import { JSON_FORMATTER_MANIFEST } from '../../features/developer/json-formatter/json-formatter.definition';
import { IMAGE_CROP_MANIFEST } from '../../features/images/image-crop/image-crop.definition';
import { IMAGE_ROTATE_MANIFEST } from '../../features/images/image-rotate/image-rotate.definition';
import { PERCENTAGE_CALCULATOR_MANIFEST } from '../../features/utilities/percentage-calculator/percentage-calculator.definition';
import { FeatureManifest } from '../../shared/contracts/feature-manifest.contract';

export const FEATURE_MANIFESTS: readonly FeatureManifest[] = [
  IMAGE_CROP_MANIFEST,
  IMAGE_ROTATE_MANIFEST,
  PERCENTAGE_CALCULATOR_MANIFEST,
  JSON_FORMATTER_MANIFEST,
];
