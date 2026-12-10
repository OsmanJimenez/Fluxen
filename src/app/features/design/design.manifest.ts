import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { GRADIENT_GENERATOR_FEATURE } from './gradient-generator/gradient-generator.definition';
import { SVG_TOOLS_FEATURE } from './svg-tools/svg-tools.definition';
import { PALETTE_GENERATOR_FEATURE } from './palette-generator/palette-generator.definition';
import { CSS_SHADOW_FEATURE } from './css-shadow/css-shadow.definition';
import { BORDER_RADIUS_FEATURE } from './border-radius/border-radius.definition';
import { TYPE_SCALE_FEATURE } from './type-scale/type-scale.definition';
import { FONT_PAIRING_FEATURE } from './font-pairing/font-pairing.definition';
import { FONT_INSPECTOR_FEATURE } from './font-inspector/font-inspector.definition';
import { SVG_OPTIMIZER_FEATURE } from './svg-optimizer/svg-optimizer.definition';
import { SVG_INSPECTOR_FEATURE } from './svg-inspector/svg-inspector.definition';
import { SPACING_CALCULATOR_FEATURE } from './spacing-calculator/spacing-calculator.definition';
import { TEXT_SHADOW_GENERATOR_FEATURE } from './text-shadow-generator/text-shadow-generator.definition';
import { GLASSMORPHISM_GENERATOR_FEATURE } from './glassmorphism-generator/glassmorphism-generator.definition';
import { NEUMORPHISM_GENERATOR_FEATURE } from './neumorphism-generator/neumorphism-generator.definition';
import { NEO_BRUTALISM_GENERATOR_FEATURE } from './neo-brutalism-generator/neo-brutalism-generator.definition';
import { CSS_BUTTON_GENERATOR_FEATURE } from './css-button-generator/css-button-generator.definition';
import { CSS_BLOB_GENERATOR_FEATURE } from './css-blob-generator/css-blob-generator.definition';
import { CSS_NOISE_GENERATOR_FEATURE } from './css-noise-generator/css-noise-generator.definition';
import { RESPONSIVE_FONT_CALCULATOR_FEATURE } from './responsive-font-calculator/responsive-font-calculator.definition';
import { ASPECT_RATIO_FEATURE } from './aspect-ratio/aspect-ratio.definition';
import { DPI_CALCULATOR_FEATURE } from './dpi-calculator/dpi-calculator.definition';

export const DESIGN_FEATURES: readonly FeatureEntry[] = [
  GRADIENT_GENERATOR_FEATURE,
  SVG_TOOLS_FEATURE,
  PALETTE_GENERATOR_FEATURE,
  CSS_SHADOW_FEATURE,
  BORDER_RADIUS_FEATURE,
  TYPE_SCALE_FEATURE,
  FONT_PAIRING_FEATURE,
  FONT_INSPECTOR_FEATURE,
  SVG_OPTIMIZER_FEATURE,
  SVG_INSPECTOR_FEATURE,
  SPACING_CALCULATOR_FEATURE,
  TEXT_SHADOW_GENERATOR_FEATURE,
  GLASSMORPHISM_GENERATOR_FEATURE,
  NEUMORPHISM_GENERATOR_FEATURE,
  NEO_BRUTALISM_GENERATOR_FEATURE,
  CSS_BUTTON_GENERATOR_FEATURE,
  CSS_BLOB_GENERATOR_FEATURE,
  CSS_NOISE_GENERATOR_FEATURE,
  RESPONSIVE_FONT_CALCULATOR_FEATURE,
  ASPECT_RATIO_FEATURE,
  DPI_CALCULATOR_FEATURE,
];
