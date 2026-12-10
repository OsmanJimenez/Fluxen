import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { PASSWORD_GENERATOR_FEATURE } from './password-generator/password-generator.definition';
import { PASSPHRASE_GENERATOR_FEATURE } from './passphrase-generator/passphrase-generator.definition';
import { EXIF_VIEWER_FEATURE } from './exif-viewer/exif-viewer.definition';
import { EXIF_REMOVER_FEATURE } from './exif-remover/exif-remover.definition';
import { JWT_INSPECT_FEATURE } from './jwt-inspect/jwt-inspect.definition';
import { RANDOM_HEX_FEATURE } from './random-hex/random-hex.definition';
import { RANDOM_BASE64_FEATURE } from './random-base64/random-base64.definition';
import { PIN_GENERATOR_FEATURE } from './pin-generator/pin-generator.definition';

export const SECURITY_FEATURES: readonly FeatureEntry[] = [
  PASSWORD_GENERATOR_FEATURE,
  PASSPHRASE_GENERATOR_FEATURE,
  EXIF_VIEWER_FEATURE,
  EXIF_REMOVER_FEATURE,
  JWT_INSPECT_FEATURE,
  RANDOM_HEX_FEATURE,
  RANDOM_BASE64_FEATURE,
  PIN_GENERATOR_FEATURE,
];
