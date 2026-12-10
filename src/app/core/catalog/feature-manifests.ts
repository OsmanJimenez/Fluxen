import { ARCHIVES_FEATURES } from '../../features/archives/archives.manifest';
import { AUDIO_FEATURES } from '../../features/audio/audio.manifest';
import { BUSINESS_FEATURES } from '../../features/business/business.manifest';
import { DATA_FEATURES } from '../../features/data/data.manifest';
import { DESIGN_FEATURES } from '../../features/design/design.manifest';
import { DEVELOPER_FEATURES } from '../../features/developer/developer.manifest';
import { IMAGES_FEATURES } from '../../features/images/images.manifest';
import { OFFICE_FEATURES } from '../../features/office/office.manifest';
import { PDF_FEATURES } from '../../features/pdf/pdf.manifest';
import { SECURITY_FEATURES } from '../../features/security/security.manifest';
import { SOCIAL_FEATURES } from '../../features/social/social.manifest';
import { TEXT_FEATURES } from '../../features/text/text.manifest';
import { UTILITIES_FEATURES } from '../../features/utilities/utilities.manifest';
import { VIDEO_FEATURES } from '../../features/video/video.manifest';
import { FeatureEntry, FeatureManifest } from '../../shared/contracts/feature-manifest.contract';

export const ALL_FEATURE_ENTRIES: readonly FeatureEntry[] = [
  ...ARCHIVES_FEATURES,
  ...AUDIO_FEATURES,
  ...BUSINESS_FEATURES,
  ...DATA_FEATURES,
  ...DESIGN_FEATURES,
  ...DEVELOPER_FEATURES,
  ...IMAGES_FEATURES,
  ...OFFICE_FEATURES,
  ...PDF_FEATURES,
  ...SECURITY_FEATURES,
  ...SOCIAL_FEATURES,
  ...TEXT_FEATURES,
  ...UTILITIES_FEATURES,
  ...VIDEO_FEATURES,
];

export const FEATURE_MANIFESTS: readonly FeatureManifest[] = ALL_FEATURE_ENTRIES.map(
  (entry) => entry.manifest
);
