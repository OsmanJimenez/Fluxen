import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { REGEX_TESTER_FEATURE } from './regex-tester/regex-tester.definition';
import { DIFF_CHECKER_FEATURE } from './diff-checker/diff-checker.definition';
import { JWT_DECODER_FEATURE } from './jwt-decoder/jwt-decoder.definition';
import { COLOR_TOOLS_FEATURE } from './color-tools/color-tools.definition';
import { UUID_GENERATOR_FEATURE } from './uuid-generator/uuid-generator.definition';
import { URL_CLEANER_FEATURE } from './url-cleaner/url-cleaner.definition';
import { TIMESTAMP_CONVERTER_FEATURE } from './timestamp-converter/timestamp-converter.definition';
import { BASE64_FEATURE } from './base64/base64.definition';
import { CONTRAST_CHECKER_FEATURE } from './contrast-checker/contrast-checker.definition';
import { REGEX_LIBRARY_FEATURE } from './regex-library/regex-library.definition';
import { BASE64_DECODE_FEATURE } from './base64-decode/base64-decode.definition';
import { URL_ENCODER_FEATURE } from './url-encoder/url-encoder.definition';
import { URL_DECODER_FEATURE } from './url-decoder/url-decoder.definition';
import { HTML_ENTITIES_FEATURE } from './html-entities/html-entities.definition';
import { HTML_DECODE_FEATURE } from './html-decode/html-decode.definition';
import { NANOID_GENERATOR_FEATURE } from './nanoid-generator/nanoid-generator.definition';
import { SQL_FORMATTER_FEATURE } from './sql-formatter/sql-formatter.definition';
import { SQL_MINIFIER_FEATURE } from './sql-minifier/sql-minifier.definition';
import { YAML_FORMATTER_FEATURE } from './yaml-formatter/yaml-formatter.definition';
import { XML_FORMATTER_FEATURE } from './xml-formatter/xml-formatter.definition';
import { XML_VALIDATOR_FEATURE } from './xml-validator/xml-validator.definition';
import { CRON_HELPER_FEATURE } from './cron-helper/cron-helper.definition';
import { HTTP_STATUS_FEATURE } from './http-status/http-status.definition';
import { MIME_LOOKUP_FEATURE } from './mime-lookup/mime-lookup.definition';
import { USER_AGENT_FEATURE } from './user-agent/user-agent.definition';
import { BROWSER_INFO_FEATURE } from './browser-info/browser-info.definition';
import { KEYBOARD_TESTER_FEATURE } from './keyboard-tester/keyboard-tester.definition';
import { HEX_ENCODER_FEATURE } from './hex-encoder/hex-encoder.definition';
import { HEX_DECODER_FEATURE } from './hex-decoder/hex-decoder.definition';
import { BINARY_CONVERTER_FEATURE } from './binary-converter/binary-converter.definition';
import { ASCII_CONVERTER_FEATURE } from './ascii-converter/ascii-converter.definition';
import { OCTAL_CONVERTER_FEATURE } from './octal-converter/octal-converter.definition';
import { UNICODE_CONVERTER_FEATURE } from './unicode-converter/unicode-converter.definition';
import { CODE_POINT_CONVERTER_FEATURE } from './code-point-converter/code-point-converter.definition';
import { BASE32_ENCODER_FEATURE } from './base32-encoder/base32-encoder.definition';
import { ROT13_FEATURE } from './rot13/rot13.definition';
import { MORSE_CODE_FEATURE } from './morse-code/morse-code.definition';
import { UNICODE_INSPECTOR_FEATURE } from './unicode-inspector/unicode-inspector.definition';
import { URL_PARSER_FEATURE } from './url-parser/url-parser.definition';
import { UTM_CLEANER_FEATURE } from './utm-cleaner/utm-cleaner.definition';
import { QUERY_STRING_BUILDER_FEATURE } from './query-string-builder/query-string-builder.definition';
import { QUERY_STRING_PARSER_FEATURE } from './query-string-parser/query-string-parser.definition';
import { UTM_BUILDER_FEATURE } from './utm-builder/utm-builder.definition';
import { HTTP_CLIENT_FEATURE } from './http-client/http-client.definition';
import { CURL_CONVERTER_FEATURE } from './curl-converter/curl-converter.definition';
import { CURL_GENERATOR_FEATURE } from './curl-generator/curl-generator.definition';
import { FETCH_GENERATOR_FEATURE } from './fetch-generator/fetch-generator.definition';
import { AXIOS_GENERATOR_FEATURE } from './axios-generator/axios-generator.definition';
import { HTTPIE_GENERATOR_FEATURE } from './httpie-generator/httpie-generator.definition';
import { HTTP_HEADERS_REFERENCE_FEATURE } from './http-headers-reference/http-headers-reference.definition';
import { GIT_COMMANDS_FEATURE } from './git-commands/git-commands.definition';
import { ASCII_TABLE_FEATURE } from './ascii-table/ascii-table.definition';
import { GITIGNORE_GENERATOR_FEATURE } from './gitignore-generator/gitignore-generator.definition';
import { CONVENTIONAL_COMMIT_FEATURE } from './conventional-commit/conventional-commit.definition';
import { GIT_BRANCH_NAME_FEATURE } from './git-branch-name/git-branch-name.definition';
import { SEMVER_CALCULATOR_FEATURE } from './semver-calculator/semver-calculator.definition';
import { SEMVER_PARSER_FEATURE } from './semver-parser/semver-parser.definition';
import { GITHUB_URL_PARSER_FEATURE } from './github-url-parser/github-url-parser.definition';
import { SQL_INSERT_GENERATOR_FEATURE } from './sql-insert-generator/sql-insert-generator.definition';
import { SQL_IN_CLAUSE_FEATURE } from './sql-in-clause/sql-in-clause.definition';
import { MOCK_JSON_FEATURE } from './mock-json/mock-json.definition';
import { HTML_FORMATTER_FEATURE } from './html-formatter/html-formatter.definition';
import { HTML_MINIFIER_FEATURE } from './html-minifier/html-minifier.definition';
import { CSS_FORMATTER_FEATURE } from './css-formatter/css-formatter.definition';
import { CSS_MINIFIER_FEATURE } from './css-minifier/css-minifier.definition';
import { HTML_PLAYGROUND_FEATURE } from './html-playground/html-playground.definition';
import { CSS_PLAYGROUND_FEATURE } from './css-playground/css-playground.definition';
import { JAVASCRIPT_PLAYGROUND_FEATURE } from './javascript-playground/javascript-playground.definition';
import { REGEX_ESCAPE_FEATURE } from './regex-escape/regex-escape.definition';
import { REGEX_SPLITTER_FEATURE } from './regex-splitter/regex-splitter.definition';
import { REGEX_MATCH_EXTRACTOR_FEATURE } from './regex-match-extractor/regex-match-extractor.definition';
import { JWT_GENERATOR_FEATURE } from './jwt-generator/jwt-generator.definition';
import { SUBNET_CALCULATOR_FEATURE } from './subnet-calculator/subnet-calculator.definition';
import { CIDR_SPLITTER_FEATURE } from './cidr-splitter/cidr-splitter.definition';
import { IP_RANGE_TO_CIDR_FEATURE } from './ip-range-to-cidr/ip-range-to-cidr.definition';
import { IPV6_CALCULATOR_FEATURE } from './ipv6-calculator/ipv6-calculator.definition';
import { IP_CONVERTER_FEATURE } from './ip-converter/ip-converter.definition';
import { CHMOD_CALCULATOR_FEATURE } from './chmod-calculator/chmod-calculator.definition';
import { CODE_TO_IMAGE_FEATURE } from './code-to-image/code-to-image.definition';
import { UNIX_TIMESTAMP_FEATURE } from './unix-timestamp/unix-timestamp.definition';
import { CAMEL_CASE_FEATURE } from './camel-case/camel-case.definition';
import { PASCAL_CASE_FEATURE } from './pascal-case/pascal-case.definition';
import { SNAKE_CASE_FEATURE } from './snake-case/snake-case.definition';
import { KEBAB_CASE_FEATURE } from './kebab-case/kebab-case.definition';
import { SLUG_GENERATOR_FEATURE } from './slug-generator/slug-generator.definition';
import { WHITESPACE_VISUALIZER_FEATURE } from './whitespace-visualizer/whitespace-visualizer.definition';
import { CONSTANT_CASE_FEATURE } from './constant-case/constant-case.definition';
import { DOT_CASE_FEATURE } from './dot-case/dot-case.definition';
import { PATH_CASE_FEATURE } from './path-case/path-case.definition';
import { LOWERCASE_FEATURE } from './lowercase/lowercase.definition';
import { UPPERCASE_FEATURE } from './uppercase/uppercase.definition';
import { TITLE_CASE_FEATURE } from './title-case/title-case.definition';
import { SENTENCE_CASE_FEATURE } from './sentence-case/sentence-case.definition';
import { CLAMP_GENERATOR_FEATURE } from './clamp-generator/clamp-generator.definition';
import { HEX_VIEWER_FEATURE } from './hex-viewer/hex-viewer.definition';
import { PX_TO_REM_FEATURE } from './px-to-rem/px-to-rem.definition';
import { VIEWPORT_CALCULATOR_FEATURE } from './viewport-calculator/viewport-calculator.definition';
import { GRID_CALCULATOR_FEATURE } from './grid-calculator/grid-calculator.definition';
import { GOLDEN_RATIO_FEATURE } from './golden-ratio/golden-ratio.definition';
import { NUMBER_BASE_CONVERTER_FEATURE } from './number-base-converter/number-base-converter.definition';
import { RANDOM_STRING_FEATURE } from './random-string/random-string.definition';
import { SECRET_GENERATOR_FEATURE } from './secret-generator/secret-generator.definition';
import { FILE_HASH_FEATURE } from './file-hash/file-hash.definition';
import { TOTP_GENERATOR_FEATURE } from './totp-generator/totp-generator.definition';
import { KEY_PAIR_GENERATOR_FEATURE } from './key-pair-generator/key-pair-generator.definition';
import { SSH_KEY_GENERATOR_FEATURE } from './ssh-key-generator/ssh-key-generator.definition';
import { RSA_KEY_GENERATOR_FEATURE } from './rsa-key-generator/rsa-key-generator.definition';
import { OG_IMAGE_MAKER_FEATURE } from './og-image-maker/og-image-maker.definition';

export const DEVELOPER_FEATURES: readonly FeatureEntry[] = [
  REGEX_TESTER_FEATURE,
  DIFF_CHECKER_FEATURE,
  JWT_DECODER_FEATURE,
  COLOR_TOOLS_FEATURE,
  UUID_GENERATOR_FEATURE,
  URL_CLEANER_FEATURE,
  TIMESTAMP_CONVERTER_FEATURE,
  BASE64_FEATURE,
  CONTRAST_CHECKER_FEATURE,
  REGEX_LIBRARY_FEATURE,
  BASE64_DECODE_FEATURE,
  URL_ENCODER_FEATURE,
  URL_DECODER_FEATURE,
  HTML_ENTITIES_FEATURE,
  HTML_DECODE_FEATURE,
  NANOID_GENERATOR_FEATURE,
  SQL_FORMATTER_FEATURE,
  SQL_MINIFIER_FEATURE,
  YAML_FORMATTER_FEATURE,
  XML_FORMATTER_FEATURE,
  XML_VALIDATOR_FEATURE,
  CRON_HELPER_FEATURE,
  HTTP_STATUS_FEATURE,
  MIME_LOOKUP_FEATURE,
  USER_AGENT_FEATURE,
  BROWSER_INFO_FEATURE,
  KEYBOARD_TESTER_FEATURE,
  HEX_ENCODER_FEATURE,
  HEX_DECODER_FEATURE,
  BINARY_CONVERTER_FEATURE,
  ASCII_CONVERTER_FEATURE,
  OCTAL_CONVERTER_FEATURE,
  UNICODE_CONVERTER_FEATURE,
  CODE_POINT_CONVERTER_FEATURE,
  BASE32_ENCODER_FEATURE,
  ROT13_FEATURE,
  MORSE_CODE_FEATURE,
  UNICODE_INSPECTOR_FEATURE,
  URL_PARSER_FEATURE,
  UTM_CLEANER_FEATURE,
  QUERY_STRING_BUILDER_FEATURE,
  QUERY_STRING_PARSER_FEATURE,
  UTM_BUILDER_FEATURE,
  HTTP_CLIENT_FEATURE,
  CURL_CONVERTER_FEATURE,
  CURL_GENERATOR_FEATURE,
  FETCH_GENERATOR_FEATURE,
  AXIOS_GENERATOR_FEATURE,
  HTTPIE_GENERATOR_FEATURE,
  HTTP_HEADERS_REFERENCE_FEATURE,
  GIT_COMMANDS_FEATURE,
  ASCII_TABLE_FEATURE,
  GITIGNORE_GENERATOR_FEATURE,
  CONVENTIONAL_COMMIT_FEATURE,
  GIT_BRANCH_NAME_FEATURE,
  SEMVER_CALCULATOR_FEATURE,
  SEMVER_PARSER_FEATURE,
  GITHUB_URL_PARSER_FEATURE,
  SQL_INSERT_GENERATOR_FEATURE,
  SQL_IN_CLAUSE_FEATURE,
  MOCK_JSON_FEATURE,
  HTML_FORMATTER_FEATURE,
  HTML_MINIFIER_FEATURE,
  CSS_FORMATTER_FEATURE,
  CSS_MINIFIER_FEATURE,
  HTML_PLAYGROUND_FEATURE,
  CSS_PLAYGROUND_FEATURE,
  JAVASCRIPT_PLAYGROUND_FEATURE,
  REGEX_ESCAPE_FEATURE,
  REGEX_SPLITTER_FEATURE,
  REGEX_MATCH_EXTRACTOR_FEATURE,
  JWT_GENERATOR_FEATURE,
  SUBNET_CALCULATOR_FEATURE,
  CIDR_SPLITTER_FEATURE,
  IP_RANGE_TO_CIDR_FEATURE,
  IPV6_CALCULATOR_FEATURE,
  IP_CONVERTER_FEATURE,
  CHMOD_CALCULATOR_FEATURE,
  CODE_TO_IMAGE_FEATURE,
  UNIX_TIMESTAMP_FEATURE,
  CAMEL_CASE_FEATURE,
  PASCAL_CASE_FEATURE,
  SNAKE_CASE_FEATURE,
  KEBAB_CASE_FEATURE,
  SLUG_GENERATOR_FEATURE,
  WHITESPACE_VISUALIZER_FEATURE,
  CONSTANT_CASE_FEATURE,
  DOT_CASE_FEATURE,
  PATH_CASE_FEATURE,
  LOWERCASE_FEATURE,
  UPPERCASE_FEATURE,
  TITLE_CASE_FEATURE,
  SENTENCE_CASE_FEATURE,
  CLAMP_GENERATOR_FEATURE,
  HEX_VIEWER_FEATURE,
  PX_TO_REM_FEATURE,
  VIEWPORT_CALCULATOR_FEATURE,
  GRID_CALCULATOR_FEATURE,
  GOLDEN_RATIO_FEATURE,
  NUMBER_BASE_CONVERTER_FEATURE,
  RANDOM_STRING_FEATURE,
  SECRET_GENERATOR_FEATURE,
  FILE_HASH_FEATURE,
  TOTP_GENERATOR_FEATURE,
  KEY_PAIR_GENERATOR_FEATURE,
  SSH_KEY_GENERATOR_FEATURE,
  RSA_KEY_GENERATOR_FEATURE,
  OG_IMAGE_MAKER_FEATURE,
];
