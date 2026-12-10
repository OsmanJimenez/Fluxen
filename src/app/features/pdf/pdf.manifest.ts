import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { PDF_MERGE_FEATURE } from './pdf-merge/pdf-merge.definition';
import { PDF_SPLIT_FEATURE } from './pdf-split/pdf-split.definition';
import { PDF_ROTATE_FEATURE } from './pdf-rotate/pdf-rotate.definition';
import { PDF_TO_IMAGES_FEATURE } from './pdf-to-images/pdf-to-images.definition';
import { IMAGES_TO_PDF_FEATURE } from './images-to-pdf/images-to-pdf.definition';
import { PDF_EDITOR_FEATURE } from './pdf-editor/pdf-editor.definition';
import { PDF_STUDIO_FEATURE } from './pdf-studio/pdf-studio.definition';
import { PDF_COMPRESS_FEATURE } from './pdf-compress/pdf-compress.definition';
import { PDF_UNLOCK_FEATURE } from './pdf-unlock/pdf-unlock.definition';
import { PDF_REDACT_FEATURE } from './pdf-redact/pdf-redact.definition';
import { PDF_VIEWER_FEATURE } from './pdf-viewer/pdf-viewer.definition';
import { PDF_EXTRACT_FEATURE } from './pdf-extract/pdf-extract.definition';
import { PDF_DELETE_PAGES_FEATURE } from './pdf-delete-pages/pdf-delete-pages.definition';
import { PDF_REORDER_FEATURE } from './pdf-reorder/pdf-reorder.definition';
import { PDF_DUPLICATE_FEATURE } from './pdf-duplicate/pdf-duplicate.definition';
import { PDF_REVERSE_FEATURE } from './pdf-reverse/pdf-reverse.definition';
import { PDF_ORGANIZER_FEATURE } from './pdf-organizer/pdf-organizer.definition';
import { PDF_ANNOTATE_FEATURE } from './pdf-annotate/pdf-annotate.definition';
import { PDF_SIGN_FEATURE } from './pdf-sign/pdf-sign.definition';
import { PDF_TO_TEXT_FEATURE } from './pdf-to-text/pdf-to-text.definition';
import { PDF_INSPECTOR_FEATURE } from './pdf-inspector/pdf-inspector.definition';
import { PDF_REMOVE_METADATA_FEATURE } from './pdf-remove-metadata/pdf-remove-metadata.definition';
import { PDF_SIZE_ANALYZER_FEATURE } from './pdf-size-analyzer/pdf-size-analyzer.definition';
import { PDF_WATERMARK_FEATURE } from './pdf-watermark/pdf-watermark.definition';
import { PDF_PAGE_NUMBERS_FEATURE } from './pdf-page-numbers/pdf-page-numbers.definition';
import { PDF_SCREENSHOT_FEATURE } from './pdf-screenshot/pdf-screenshot.definition';
import { PDF_DELETE_BLANK_FEATURE } from './pdf-delete-blank/pdf-delete-blank.definition';
import { PDF_COMPARE_FEATURE } from './pdf-compare/pdf-compare.definition';
import { PDF_HEADER_FOOTER_FEATURE } from './pdf-header-footer/pdf-header-footer.definition';
import { PDF_ADD_DATE_FEATURE } from './pdf-add-date/pdf-add-date.definition';
import { PDF_BATES_FEATURE } from './pdf-bates/pdf-bates.definition';
import { PDF_FLATTEN_FEATURE } from './pdf-flatten/pdf-flatten.definition';
import { PDF_STRUCTURE_FEATURE } from './pdf-structure/pdf-structure.definition';
import { PDF_PAGE_COUNTER_FEATURE } from './pdf-page-counter/pdf-page-counter.definition';
import { PDF_PAGE_DIMENSIONS_FEATURE } from './pdf-page-dimensions/pdf-page-dimensions.definition';
import { PDF_VERSION_FEATURE } from './pdf-version/pdf-version.definition';
import { PDF_FONTS_FEATURE } from './pdf-fonts/pdf-fonts.definition';
import { PDF_ATTACHMENTS_FEATURE } from './pdf-attachments/pdf-attachments.definition';
import { PDF_COLOR_SPACE_FEATURE } from './pdf-color-space/pdf-color-space.definition';
import { TEXT_TO_PDF_FEATURE } from './text-to-pdf/text-to-pdf.definition';
import { MARKDOWN_TO_PDF_FEATURE } from './markdown-to-pdf/markdown-to-pdf.definition';
import { HTML_TO_PDF_FEATURE } from './html-to-pdf/html-to-pdf.definition';
import { PDF_WORD_COUNTER_FEATURE } from './pdf-word-counter/pdf-word-counter.definition';
import { PDF_TO_HTML_FEATURE } from './pdf-to-html/pdf-to-html.definition';
import { PDF_PRESENTATION_FEATURE } from './pdf-presentation/pdf-presentation.definition';
import { PDF_TO_WEBP_FEATURE } from './pdf-to-webp/pdf-to-webp.definition';
import { PDF_TO_JPG_FEATURE } from './pdf-to-jpg/pdf-to-jpg.definition';
import { PDF_TO_PNG_FEATURE } from './pdf-to-png/pdf-to-png.definition';
import { PDF_EXTRACT_ODD_EVEN_FEATURE } from './pdf-extract-odd-even/pdf-extract-odd-even.definition';
import { PDF_PROTECT_FEATURE } from './pdf-protect/pdf-protect.definition';
import { PDF_CHANGE_PASSWORD_FEATURE } from './pdf-change-password/pdf-change-password.definition';
import { PDF_RESTRICT_FEATURE } from './pdf-restrict/pdf-restrict.definition';
import { PDF_N_UP_FEATURE } from './pdf-n-up/pdf-n-up.definition';
import { PDF_BOOKLET_FEATURE } from './pdf-booklet/pdf-booklet.definition';
import { PDF_CROP_FEATURE } from './pdf-crop/pdf-crop.definition';
import { PDF_RESIZE_FEATURE } from './pdf-resize/pdf-resize.definition';
import { PDF_MARGINS_FEATURE } from './pdf-margins/pdf-margins.definition';
import { PDF_INTERLEAVE_FEATURE } from './pdf-interleave/pdf-interleave.definition';
import { LATEX_EDITOR_FEATURE } from './latex-editor/latex-editor.definition';

export const PDF_FEATURES: readonly FeatureEntry[] = [
  PDF_MERGE_FEATURE,
  PDF_SPLIT_FEATURE,
  PDF_ROTATE_FEATURE,
  PDF_TO_IMAGES_FEATURE,
  IMAGES_TO_PDF_FEATURE,
  PDF_EDITOR_FEATURE,
  PDF_STUDIO_FEATURE,
  PDF_COMPRESS_FEATURE,
  PDF_UNLOCK_FEATURE,
  PDF_REDACT_FEATURE,
  PDF_VIEWER_FEATURE,
  PDF_EXTRACT_FEATURE,
  PDF_DELETE_PAGES_FEATURE,
  PDF_REORDER_FEATURE,
  PDF_DUPLICATE_FEATURE,
  PDF_REVERSE_FEATURE,
  PDF_ORGANIZER_FEATURE,
  PDF_ANNOTATE_FEATURE,
  PDF_SIGN_FEATURE,
  PDF_TO_TEXT_FEATURE,
  PDF_INSPECTOR_FEATURE,
  PDF_REMOVE_METADATA_FEATURE,
  PDF_SIZE_ANALYZER_FEATURE,
  PDF_WATERMARK_FEATURE,
  PDF_PAGE_NUMBERS_FEATURE,
  PDF_SCREENSHOT_FEATURE,
  PDF_DELETE_BLANK_FEATURE,
  PDF_COMPARE_FEATURE,
  PDF_HEADER_FOOTER_FEATURE,
  PDF_ADD_DATE_FEATURE,
  PDF_BATES_FEATURE,
  PDF_FLATTEN_FEATURE,
  PDF_STRUCTURE_FEATURE,
  PDF_PAGE_COUNTER_FEATURE,
  PDF_PAGE_DIMENSIONS_FEATURE,
  PDF_VERSION_FEATURE,
  PDF_FONTS_FEATURE,
  PDF_ATTACHMENTS_FEATURE,
  PDF_COLOR_SPACE_FEATURE,
  TEXT_TO_PDF_FEATURE,
  MARKDOWN_TO_PDF_FEATURE,
  HTML_TO_PDF_FEATURE,
  PDF_WORD_COUNTER_FEATURE,
  PDF_TO_HTML_FEATURE,
  PDF_PRESENTATION_FEATURE,
  PDF_TO_WEBP_FEATURE,
  PDF_TO_JPG_FEATURE,
  PDF_TO_PNG_FEATURE,
  PDF_EXTRACT_ODD_EVEN_FEATURE,
  PDF_PROTECT_FEATURE,
  PDF_CHANGE_PASSWORD_FEATURE,
  PDF_RESTRICT_FEATURE,
  PDF_N_UP_FEATURE,
  PDF_BOOKLET_FEATURE,
  PDF_CROP_FEATURE,
  PDF_RESIZE_FEATURE,
  PDF_MARGINS_FEATURE,
  PDF_INTERLEAVE_FEATURE,
  LATEX_EDITOR_FEATURE,
];
