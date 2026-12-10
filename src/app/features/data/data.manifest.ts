import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { CSV_TO_JSON_FEATURE } from './csv-to-json/csv-to-json.definition';
import { JSON_TO_CSV_FEATURE } from './json-to-csv/json-to-csv.definition';
import { XLSX_TO_CSV_FEATURE } from './xlsx-to-csv/xlsx-to-csv.definition';
import { CSV_STUDIO_FEATURE } from './csv-studio/csv-studio.definition';
import { JSON_STUDIO_FEATURE } from './json-studio/json-studio.definition';
import { JSON_FORMATTER_FEATURE } from './json-formatter/json-formatter.definition';
import { MOCK_DATA_GENERATOR_FEATURE } from './mock-data-generator/mock-data-generator.definition';
import { CSV_ANALYZER_FEATURE } from './csv-analyzer/csv-analyzer.definition';
import { CSV_CLEANER_FEATURE } from './csv-cleaner/csv-cleaner.definition';
import { CSV_CHART_FEATURE } from './csv-chart/csv-chart.definition';
import { CSV_DUPLICATES_FEATURE } from './csv-duplicates/csv-duplicates.definition';
import { CSV_MISSING_FEATURE } from './csv-missing/csv-missing.definition';
import { CSV_SPLIT_COLUMN_FEATURE } from './csv-split-column/csv-split-column.definition';
import { CSV_MERGE_COLUMNS_FEATURE } from './csv-merge-columns/csv-merge-columns.definition';
import { CSV_SORT_FILTER_FEATURE } from './csv-sort-filter/csv-sort-filter.definition';
import { JSON_VALIDATOR_FEATURE } from './json-validator/json-validator.definition';
import { JSON_VIEWER_FEATURE } from './json-viewer/json-viewer.definition';
import { JSON_SCHEMA_FEATURE } from './json-schema/json-schema.definition';
import { JSON_DIFF_FEATURE } from './json-diff/json-diff.definition';
import { TSV_TO_CSV_FEATURE } from './tsv-to-csv/tsv-to-csv.definition';
import { CSV_TO_TSV_FEATURE } from './csv-to-tsv/csv-to-tsv.definition';
import { CSV_DELIMITER_CONVERTER_FEATURE } from './csv-delimiter-converter/csv-delimiter-converter.definition';
import { CSV_VALIDATOR_FEATURE } from './csv-validator/csv-validator.definition';
import { CSV_FORMATTER_FEATURE } from './csv-formatter/csv-formatter.definition';
import { STATISTICS_CALCULATOR_FEATURE } from './statistics-calculator/statistics-calculator.definition';
import { STANDARD_DEVIATION_FEATURE } from './standard-deviation/standard-deviation.definition';
import { PERCENTILE_CALCULATOR_FEATURE } from './percentile-calculator/percentile-calculator.definition';
import { YAML_JSON_FEATURE } from './yaml-json/yaml-json.definition';
import { JSON_MINIFIER_FEATURE } from './json-minifier/json-minifier.definition';
import { JSON_SORT_KEYS_FEATURE } from './json-sort-keys/json-sort-keys.definition';
import { JSON_FLATTEN_FEATURE } from './json-flatten/json-flatten.definition';
import { JSON_UNFLATTEN_FEATURE } from './json-unflatten/json-unflatten.definition';
import { JSON_ESCAPE_FEATURE } from './json-escape/json-escape.definition';
import { JSON_UNESCAPE_FEATURE } from './json-unescape/json-unescape.definition';
import { JSON_PATH_FEATURE } from './json-path/json-path.definition';
import { JSON_TO_TYPESCRIPT_FEATURE } from './json-to-typescript/json-to-typescript.definition';
import { CSV_TO_SQL_FEATURE } from './csv-to-sql/csv-to-sql.definition';
import { JSON_TO_SQL_FEATURE } from './json-to-sql/json-to-sql.definition';
import { MOCK_CSV_FEATURE } from './mock-csv/mock-csv.definition';

export const DATA_FEATURES: readonly FeatureEntry[] = [
  CSV_TO_JSON_FEATURE,
  JSON_TO_CSV_FEATURE,
  XLSX_TO_CSV_FEATURE,
  CSV_STUDIO_FEATURE,
  JSON_STUDIO_FEATURE,
  JSON_FORMATTER_FEATURE,
  MOCK_DATA_GENERATOR_FEATURE,
  CSV_ANALYZER_FEATURE,
  CSV_CLEANER_FEATURE,
  CSV_CHART_FEATURE,
  CSV_DUPLICATES_FEATURE,
  CSV_MISSING_FEATURE,
  CSV_SPLIT_COLUMN_FEATURE,
  CSV_MERGE_COLUMNS_FEATURE,
  CSV_SORT_FILTER_FEATURE,
  JSON_VALIDATOR_FEATURE,
  JSON_VIEWER_FEATURE,
  JSON_SCHEMA_FEATURE,
  JSON_DIFF_FEATURE,
  TSV_TO_CSV_FEATURE,
  CSV_TO_TSV_FEATURE,
  CSV_DELIMITER_CONVERTER_FEATURE,
  CSV_VALIDATOR_FEATURE,
  CSV_FORMATTER_FEATURE,
  STATISTICS_CALCULATOR_FEATURE,
  STANDARD_DEVIATION_FEATURE,
  PERCENTILE_CALCULATOR_FEATURE,
  YAML_JSON_FEATURE,
  JSON_MINIFIER_FEATURE,
  JSON_SORT_KEYS_FEATURE,
  JSON_FLATTEN_FEATURE,
  JSON_UNFLATTEN_FEATURE,
  JSON_ESCAPE_FEATURE,
  JSON_UNESCAPE_FEATURE,
  JSON_PATH_FEATURE,
  JSON_TO_TYPESCRIPT_FEATURE,
  CSV_TO_SQL_FEATURE,
  JSON_TO_SQL_FEATURE,
  MOCK_CSV_FEATURE,
];
