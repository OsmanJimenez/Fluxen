import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { ZIP_CREATE_FEATURE } from './zip-create/zip-create.definition';
import { ZIP_EXTRACT_FEATURE } from './zip-extract/zip-extract.definition';
import { ZIP_TOOL_FEATURE } from './zip-tool/zip-tool.definition';
import { ZIP_BROWSER_FEATURE } from './zip-browser/zip-browser.definition';

export const ARCHIVES_FEATURES: readonly FeatureEntry[] = [
  ZIP_CREATE_FEATURE,
  ZIP_EXTRACT_FEATURE,
  ZIP_TOOL_FEATURE,
  ZIP_BROWSER_FEATURE,
];
