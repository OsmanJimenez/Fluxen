import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { MARKDOWN_EDITOR_FEATURE } from './markdown-editor/markdown-editor.definition';
import { TEXT_CLEANER_FEATURE } from './text-cleaner/text-cleaner.definition';
import { WORD_COUNTER_FEATURE } from './word-counter/word-counter.definition';
import { CASE_CONVERTER_FEATURE } from './case-converter/case-converter.definition';
import { MARKDOWN_PREVIEW_FEATURE } from './markdown-preview/markdown-preview.definition';
import { TEXT_ANALYZER_FEATURE } from './text-analyzer/text-analyzer.definition';
import { CHARACTER_COUNTER_FEATURE } from './character-counter/character-counter.definition';
import { READING_TIME_FEATURE } from './reading-time/reading-time.definition';
import { REMOVE_DUPLICATE_LINES_FEATURE } from './remove-duplicate-lines/remove-duplicate-lines.definition';
import { SORT_LINES_FEATURE } from './sort-lines/sort-lines.definition';
import { REVERSE_LINES_FEATURE } from './reverse-lines/reverse-lines.definition';
import { REMOVE_EMPTY_LINES_FEATURE } from './remove-empty-lines/remove-empty-lines.definition';
import { EXTRACT_URLS_FEATURE } from './extract-urls/extract-urls.definition';
import { EXTRACT_EMAILS_FEATURE } from './extract-emails/extract-emails.definition';
import { EXTRACT_HASHTAGS_FEATURE } from './extract-hashtags/extract-hashtags.definition';
import { EXTRACT_MENTIONS_FEATURE } from './extract-mentions/extract-mentions.definition';
import { LOREM_IPSUM_FEATURE } from './lorem-ipsum/lorem-ipsum.definition';
import { TEXT_DIFF_FEATURE } from './text-diff/text-diff.definition';
import { FIND_REPLACE_FEATURE } from './find-replace/find-replace.definition';
import { LINE_NUMBERS_FEATURE } from './line-numbers/line-numbers.definition';
import { MARKDOWN_TO_HTML_FEATURE } from './markdown-to-html/markdown-to-html.definition';
import { HTML_TO_MARKDOWN_FEATURE } from './html-to-markdown/html-to-markdown.definition';
import { MARKDOWN_TOC_FEATURE } from './markdown-toc/markdown-toc.definition';
import { MARKDOWN_LINK_EXTRACTOR_FEATURE } from './markdown-link-extractor/markdown-link-extractor.definition';
import { MARKDOWN_FORMATTER_FEATURE } from './markdown-formatter/markdown-formatter.definition';
import { DUPLICATE_WORD_FINDER_FEATURE } from './duplicate-word-finder/duplicate-word-finder.definition';
import { REPEATED_PHRASE_FINDER_FEATURE } from './repeated-phrase-finder/repeated-phrase-finder.definition';
import { SHUFFLE_LINES_FEATURE } from './shuffle-lines/shuffle-lines.definition';
import { TRIM_WHITESPACE_FEATURE } from './trim-whitespace/trim-whitespace.definition';
import { REMOVE_EXTRA_SPACES_FEATURE } from './remove-extra-spaces/remove-extra-spaces.definition';
import { STRIP_HTML_TAGS_FEATURE } from './strip-html-tags/strip-html-tags.definition';
import { SMART_QUOTES_FEATURE } from './smart-quotes/smart-quotes.definition';
import { EXTRACT_NUMBERS_FEATURE } from './extract-numbers/extract-numbers.definition';
import { EXTRACT_PHONE_NUMBERS_FEATURE } from './extract-phone-numbers/extract-phone-numbers.definition';
import { SENTENCE_COUNTER_FEATURE } from './sentence-counter/sentence-counter.definition';
import { PARAGRAPH_COUNTER_FEATURE } from './paragraph-counter/paragraph-counter.definition';
import { LINE_COUNTER_FEATURE } from './line-counter/line-counter.definition';
import { MARKDOWN_DIFF_FEATURE } from './markdown-diff/markdown-diff.definition';
import { FANCY_TEXT_GENERATOR_FEATURE } from './fancy-text-generator/fancy-text-generator.definition';
import { BOLD_TEXT_GENERATOR_FEATURE } from './bold-text-generator/bold-text-generator.definition';
import { ITALIC_TEXT_GENERATOR_FEATURE } from './italic-text-generator/italic-text-generator.definition';
import { CURSIVE_TEXT_GENERATOR_FEATURE } from './cursive-text-generator/cursive-text-generator.definition';
import { STRIKETHROUGH_TEXT_FEATURE } from './strikethrough-text/strikethrough-text.definition';
import { UPSIDE_DOWN_TEXT_FEATURE } from './upside-down-text/upside-down-text.definition';
import { SMALL_CAPS_TEXT_FEATURE } from './small-caps-text/small-caps-text.definition';
import { BUBBLE_TEXT_FEATURE } from './bubble-text/bubble-text.definition';
import { FANCY_TO_PLAIN_TEXT_FEATURE } from './fancy-to-plain-text/fancy-to-plain-text.definition';
import { TEXT_REDACTOR_FEATURE } from './text-redactor/text-redactor.definition';
import { ENCRYPT_TEXT_FEATURE } from './encrypt-text/encrypt-text.definition';
import { DECRYPT_TEXT_FEATURE } from './decrypt-text/decrypt-text.definition';

export const TEXT_FEATURES: readonly FeatureEntry[] = [
  MARKDOWN_EDITOR_FEATURE,
  TEXT_CLEANER_FEATURE,
  WORD_COUNTER_FEATURE,
  CASE_CONVERTER_FEATURE,
  MARKDOWN_PREVIEW_FEATURE,
  TEXT_ANALYZER_FEATURE,
  CHARACTER_COUNTER_FEATURE,
  READING_TIME_FEATURE,
  REMOVE_DUPLICATE_LINES_FEATURE,
  SORT_LINES_FEATURE,
  REVERSE_LINES_FEATURE,
  REMOVE_EMPTY_LINES_FEATURE,
  EXTRACT_URLS_FEATURE,
  EXTRACT_EMAILS_FEATURE,
  EXTRACT_HASHTAGS_FEATURE,
  EXTRACT_MENTIONS_FEATURE,
  LOREM_IPSUM_FEATURE,
  TEXT_DIFF_FEATURE,
  FIND_REPLACE_FEATURE,
  LINE_NUMBERS_FEATURE,
  MARKDOWN_TO_HTML_FEATURE,
  HTML_TO_MARKDOWN_FEATURE,
  MARKDOWN_TOC_FEATURE,
  MARKDOWN_LINK_EXTRACTOR_FEATURE,
  MARKDOWN_FORMATTER_FEATURE,
  DUPLICATE_WORD_FINDER_FEATURE,
  REPEATED_PHRASE_FINDER_FEATURE,
  SHUFFLE_LINES_FEATURE,
  TRIM_WHITESPACE_FEATURE,
  REMOVE_EXTRA_SPACES_FEATURE,
  STRIP_HTML_TAGS_FEATURE,
  SMART_QUOTES_FEATURE,
  EXTRACT_NUMBERS_FEATURE,
  EXTRACT_PHONE_NUMBERS_FEATURE,
  SENTENCE_COUNTER_FEATURE,
  PARAGRAPH_COUNTER_FEATURE,
  LINE_COUNTER_FEATURE,
  MARKDOWN_DIFF_FEATURE,
  FANCY_TEXT_GENERATOR_FEATURE,
  BOLD_TEXT_GENERATOR_FEATURE,
  ITALIC_TEXT_GENERATOR_FEATURE,
  CURSIVE_TEXT_GENERATOR_FEATURE,
  STRIKETHROUGH_TEXT_FEATURE,
  UPSIDE_DOWN_TEXT_FEATURE,
  SMALL_CAPS_TEXT_FEATURE,
  BUBBLE_TEXT_FEATURE,
  FANCY_TO_PLAIN_TEXT_FEATURE,
  TEXT_REDACTOR_FEATURE,
  ENCRYPT_TEXT_FEATURE,
  DECRYPT_TEXT_FEATURE,
];
