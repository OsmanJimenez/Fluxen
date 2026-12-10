import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { IMAGE_CONVERT_FEATURE } from './image-convert/image-convert.definition';
import { IMAGE_COMPRESS_FEATURE } from './image-compress/image-compress.definition';
import { IMAGE_RESIZE_FEATURE } from './image-resize/image-resize.definition';
import { PHOTO_EDITOR_FEATURE } from './photo-editor/photo-editor.definition';
import { SCREENSHOT_STUDIO_FEATURE } from './screenshot-studio/screenshot-studio.definition';
import { REMOVE_METADATA_FEATURE } from './remove-metadata/remove-metadata.definition';
import { IMAGE_CROP_FEATURE } from './image-crop/image-crop.definition';
import { IMAGE_ROTATE_FEATURE } from './image-rotate/image-rotate.definition';
import { IMAGE_METADATA_FEATURE } from './image-metadata/image-metadata.definition';
import { IMAGE_OPTIMIZER_FEATURE } from './image-optimizer/image-optimizer.definition';
import { BATCH_RESIZE_FEATURE } from './batch-resize/batch-resize.definition';
import { BATCH_CONVERT_FEATURE } from './batch-convert/batch-convert.definition';
import { BATCH_COMPRESS_FEATURE } from './batch-compress/batch-compress.definition';
import { IMAGE_REDACT_FEATURE } from './image-redact/image-redact.definition';
import { IMAGE_PIXELATE_FEATURE } from './image-pixelate/image-pixelate.definition';
import { IMAGE_SPLIT_FEATURE } from './image-split/image-split.definition';
import { IMAGE_COMBINE_FEATURE } from './image-combine/image-combine.definition';
import { CONTACT_SHEET_FEATURE } from './contact-sheet/contact-sheet.definition';
import { COLOR_EXTRACTOR_FEATURE } from './color-extractor/color-extractor.definition';
import { IMAGE_PALETTE_FEATURE } from './image-palette/image-palette.definition';
import { IMAGE_DIMENSIONS_FEATURE } from './image-dimensions/image-dimensions.definition';
import { IMAGE_COMPARE_FEATURE } from './image-compare/image-compare.definition';
import { IMAGE_WATERMARK_FEATURE } from './image-watermark/image-watermark.definition';
import { IMAGE_FILTERS_FEATURE } from './image-filters/image-filters.definition';
import { IMAGE_EFFECTS_FEATURE } from './image-effects/image-effects.definition';
import { GRAYSCALE_IMAGE_FEATURE } from './grayscale-image/grayscale-image.definition';
import { SEPIA_FILTER_FEATURE } from './sepia-filter/sepia-filter.definition';
import { INVERT_IMAGE_FEATURE } from './invert-image/invert-image.definition';
import { DUOTONE_GENERATOR_FEATURE } from './duotone-generator/duotone-generator.definition';
import { POSTERIZE_IMAGE_FEATURE } from './posterize-image/posterize-image.definition';
import { THRESHOLD_IMAGE_FEATURE } from './threshold-image/threshold-image.definition';
import { EMBOSS_IMAGE_FEATURE } from './emboss-image/emboss-image.definition';
import { EDGE_DETECTION_FEATURE } from './edge-detection/edge-detection.definition';
import { PHOTO_TO_SKETCH_FEATURE } from './photo-to-sketch/photo-to-sketch.definition';
import { HALFTONE_GENERATOR_FEATURE } from './halftone-generator/halftone-generator.definition';
import { PIXEL_ART_MAKER_FEATURE } from './pixel-art-maker/pixel-art-maker.definition';
import { COLORIZE_IMAGE_FEATURE } from './colorize-image/colorize-image.definition';
import { VIGNETTE_EFFECT_FEATURE } from './vignette-effect/vignette-effect.definition';
import { FILM_GRAIN_FEATURE } from './film-grain/film-grain.definition';
import { BLUR_IMAGE_FEATURE } from './blur-image/blur-image.definition';
import { SHARPEN_IMAGE_FEATURE } from './sharpen-image/sharpen-image.definition';
import { GAMMA_CORRECTION_FEATURE } from './gamma-correction/gamma-correction.definition';
import { HUE_SHIFT_FEATURE } from './hue-shift/hue-shift.definition';
import { SOLARIZE_IMAGE_FEATURE } from './solarize-image/solarize-image.definition';
import { IMAGE_COLOR_BLINDNESS_FEATURE } from './image-color-blindness/image-color-blindness.definition';
import { IMAGE_VIEWER_FEATURE } from './image-viewer/image-viewer.definition';
import { IMAGE_TRANSFORM_FEATURE } from './image-transform/image-transform.definition';
import { IMAGE_FLIP_FEATURE } from './image-flip/image-flip.definition';
import { BATCH_ROTATE_FEATURE } from './batch-rotate/batch-rotate.definition';
import { BATCH_CROP_FEATURE } from './batch-crop/batch-crop.definition';
import { IMAGE_BORDER_FEATURE } from './image-border/image-border.definition';
import { ROUNDED_CORNERS_FEATURE } from './rounded-corners/rounded-corners.definition';
import { CIRCLE_CROP_FEATURE } from './circle-crop/circle-crop.definition';
import { SCREENSHOT_STITCH_VERTICAL_FEATURE } from './screenshot-stitch-vertical/screenshot-stitch-vertical.definition';
import { SCREENSHOT_STITCH_HORIZONTAL_FEATURE } from './screenshot-stitch-horizontal/screenshot-stitch-horizontal.definition';
import { BROWSER_MOCKUP_FEATURE } from './browser-mockup/browser-mockup.definition';
import { MACOS_WINDOW_FRAME_FEATURE } from './macos-window-frame/macos-window-frame.definition';
import { WINDOWS_WINDOW_FRAME_FEATURE } from './windows-window-frame/windows-window-frame.definition';
import { PHONE_MOCKUP_FEATURE } from './phone-mockup/phone-mockup.definition';
import { LAPTOP_MOCKUP_FEATURE } from './laptop-mockup/laptop-mockup.definition';
import { JPG_TO_WEBP_FEATURE } from './jpg-to-webp/jpg-to-webp.definition';
import { PNG_TO_WEBP_FEATURE } from './png-to-webp/png-to-webp.definition';
import { AVIF_TO_JPG_FEATURE } from './avif-to-jpg/avif-to-jpg.definition';
import { AVIF_TO_PNG_FEATURE } from './avif-to-png/avif-to-png.definition';
import { BMP_TO_PNG_FEATURE } from './bmp-to-png/bmp-to-png.definition';
import { GIF_TO_PNG_FEATURE } from './gif-to-png/gif-to-png.definition';
import { GIF_MAKER_FEATURE } from './gif-maker/gif-maker.definition';
import { FAVICON_GENERATOR_FEATURE } from './favicon-generator/favicon-generator.definition';
import { TEXT_FAVICON_FEATURE } from './text-favicon/text-favicon.definition';
import { IMAGE_TO_ICO_FEATURE } from './image-to-ico/image-to-ico.definition';
import { APP_ICON_GENERATOR_FEATURE } from './app-icon-generator/app-icon-generator.definition';
import { REMOVE_BACKGROUND_FEATURE } from './remove-background/remove-background.definition';
import { REMOVE_WHITE_BACKGROUND_FEATURE } from './remove-white-background/remove-white-background.definition';
import { SIGNATURE_EXTRACTOR_FEATURE } from './signature-extractor/signature-extractor.definition';
import { GREEN_SCREEN_REMOVER_FEATURE } from './green-screen-remover/green-screen-remover.definition';
import { MEME_GENERATOR_FEATURE } from './meme-generator/meme-generator.definition';
import { ADD_CAPTION_FEATURE } from './add-caption/add-caption.definition';
import { ADD_TEXT_TO_IMAGE_FEATURE } from './add-text-to-image/add-text-to-image.definition';
import { IMAGE_TO_ASCII_FEATURE } from './image-to-ascii/image-to-ascii.definition';
import { SPRITE_SHEET_GENERATOR_FEATURE } from './sprite-sheet-generator/sprite-sheet-generator.definition';
import { PLACEHOLDER_IMAGE_FEATURE } from './placeholder-image/placeholder-image.definition';
import { IMAGE_TO_BASE64_FEATURE } from './image-to-base64/image-to-base64.definition';
import { BATCH_IMAGES_FEATURE } from './batch-images/batch-images.definition';
import { PDF_IMAGES_FEATURE } from './pdf-images/pdf-images.definition';
import { SVG_TO_PNG_FEATURE } from './svg-to-png/svg-to-png.definition';
import { COLOR_BLINDNESS_SIMULATOR_FEATURE } from './color-blindness-simulator/color-blindness-simulator.definition';
import { BACKGROUND_GENERATOR_FEATURE } from './background-generator/background-generator.definition';
import { MESH_GRADIENT_GENERATOR_FEATURE } from './mesh-gradient-generator/mesh-gradient-generator.definition';
import { PATTERN_GENERATOR_FEATURE } from './pattern-generator/pattern-generator.definition';
import { NOISE_TEXTURE_GENERATOR_FEATURE } from './noise-texture-generator/noise-texture-generator.definition';
import { CSS_PATTERN_GENERATOR_FEATURE } from './css-pattern-generator/css-pattern-generator.definition';
import { GIF_FRAMES_FEATURE } from './gif-frames/gif-frames.definition';
import { WEBCAM_PHOTO_FEATURE } from './webcam-photo/webcam-photo.definition';

export const IMAGES_FEATURES: readonly FeatureEntry[] = [
  IMAGE_CONVERT_FEATURE,
  IMAGE_COMPRESS_FEATURE,
  IMAGE_RESIZE_FEATURE,
  PHOTO_EDITOR_FEATURE,
  SCREENSHOT_STUDIO_FEATURE,
  REMOVE_METADATA_FEATURE,
  IMAGE_CROP_FEATURE,
  IMAGE_ROTATE_FEATURE,
  IMAGE_METADATA_FEATURE,
  IMAGE_OPTIMIZER_FEATURE,
  BATCH_RESIZE_FEATURE,
  BATCH_CONVERT_FEATURE,
  BATCH_COMPRESS_FEATURE,
  IMAGE_REDACT_FEATURE,
  IMAGE_PIXELATE_FEATURE,
  IMAGE_SPLIT_FEATURE,
  IMAGE_COMBINE_FEATURE,
  CONTACT_SHEET_FEATURE,
  COLOR_EXTRACTOR_FEATURE,
  IMAGE_PALETTE_FEATURE,
  IMAGE_DIMENSIONS_FEATURE,
  IMAGE_COMPARE_FEATURE,
  IMAGE_WATERMARK_FEATURE,
  IMAGE_FILTERS_FEATURE,
  IMAGE_EFFECTS_FEATURE,
  GRAYSCALE_IMAGE_FEATURE,
  SEPIA_FILTER_FEATURE,
  INVERT_IMAGE_FEATURE,
  DUOTONE_GENERATOR_FEATURE,
  POSTERIZE_IMAGE_FEATURE,
  THRESHOLD_IMAGE_FEATURE,
  EMBOSS_IMAGE_FEATURE,
  EDGE_DETECTION_FEATURE,
  PHOTO_TO_SKETCH_FEATURE,
  HALFTONE_GENERATOR_FEATURE,
  PIXEL_ART_MAKER_FEATURE,
  COLORIZE_IMAGE_FEATURE,
  VIGNETTE_EFFECT_FEATURE,
  FILM_GRAIN_FEATURE,
  BLUR_IMAGE_FEATURE,
  SHARPEN_IMAGE_FEATURE,
  GAMMA_CORRECTION_FEATURE,
  HUE_SHIFT_FEATURE,
  SOLARIZE_IMAGE_FEATURE,
  IMAGE_COLOR_BLINDNESS_FEATURE,
  IMAGE_VIEWER_FEATURE,
  IMAGE_TRANSFORM_FEATURE,
  IMAGE_FLIP_FEATURE,
  BATCH_ROTATE_FEATURE,
  BATCH_CROP_FEATURE,
  IMAGE_BORDER_FEATURE,
  ROUNDED_CORNERS_FEATURE,
  CIRCLE_CROP_FEATURE,
  SCREENSHOT_STITCH_VERTICAL_FEATURE,
  SCREENSHOT_STITCH_HORIZONTAL_FEATURE,
  BROWSER_MOCKUP_FEATURE,
  MACOS_WINDOW_FRAME_FEATURE,
  WINDOWS_WINDOW_FRAME_FEATURE,
  PHONE_MOCKUP_FEATURE,
  LAPTOP_MOCKUP_FEATURE,
  JPG_TO_WEBP_FEATURE,
  PNG_TO_WEBP_FEATURE,
  AVIF_TO_JPG_FEATURE,
  AVIF_TO_PNG_FEATURE,
  BMP_TO_PNG_FEATURE,
  GIF_TO_PNG_FEATURE,
  GIF_MAKER_FEATURE,
  FAVICON_GENERATOR_FEATURE,
  TEXT_FAVICON_FEATURE,
  IMAGE_TO_ICO_FEATURE,
  APP_ICON_GENERATOR_FEATURE,
  REMOVE_BACKGROUND_FEATURE,
  REMOVE_WHITE_BACKGROUND_FEATURE,
  SIGNATURE_EXTRACTOR_FEATURE,
  GREEN_SCREEN_REMOVER_FEATURE,
  MEME_GENERATOR_FEATURE,
  ADD_CAPTION_FEATURE,
  ADD_TEXT_TO_IMAGE_FEATURE,
  IMAGE_TO_ASCII_FEATURE,
  SPRITE_SHEET_GENERATOR_FEATURE,
  PLACEHOLDER_IMAGE_FEATURE,
  IMAGE_TO_BASE64_FEATURE,
  BATCH_IMAGES_FEATURE,
  PDF_IMAGES_FEATURE,
  SVG_TO_PNG_FEATURE,
  COLOR_BLINDNESS_SIMULATOR_FEATURE,
  BACKGROUND_GENERATOR_FEATURE,
  MESH_GRADIENT_GENERATOR_FEATURE,
  PATTERN_GENERATOR_FEATURE,
  NOISE_TEXTURE_GENERATOR_FEATURE,
  CSS_PATTERN_GENERATOR_FEATURE,
  GIF_FRAMES_FEATURE,
  WEBCAM_PHOTO_FEATURE,
];
