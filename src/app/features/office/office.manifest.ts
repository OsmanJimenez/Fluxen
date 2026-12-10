import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { WORD_TO_PDF_FEATURE } from './word-to-pdf/word-to-pdf.definition';
import { PPTX_TO_PDF_FEATURE } from './pptx-to-pdf/pptx-to-pdf.definition';
import { EXCEL_TO_PDF_FEATURE } from './excel-to-pdf/excel-to-pdf.definition';

export const OFFICE_FEATURES: readonly FeatureEntry[] = [
  WORD_TO_PDF_FEATURE,
  PPTX_TO_PDF_FEATURE,
  EXCEL_TO_PDF_FEATURE,
];
