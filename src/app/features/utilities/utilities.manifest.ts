import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { FILE_INSPECT_FEATURE } from './file-inspect/file-inspect.definition';
import { HASH_SHA256_FEATURE } from './hash-sha256/hash-sha256.definition';
import { FILE_SIZE_ANALYZER_FEATURE } from './file-size-analyzer/file-size-analyzer.definition';
import { BATCH_RENAME_FEATURE } from './batch-rename/batch-rename.definition';
import { DUPLICATE_FILES_FEATURE } from './duplicate-files/duplicate-files.definition';
import { FILE_COMPARE_FEATURE } from './file-compare/file-compare.definition';
import { FOLDER_INSPECTOR_FEATURE } from './folder-inspector/folder-inspector.definition';
import { ENCRYPT_FILE_FEATURE } from './encrypt-file/encrypt-file.definition';
import { DECRYPT_FILE_FEATURE } from './decrypt-file/decrypt-file.definition';
import { SCIENTIFIC_CALCULATOR_PRO_FEATURE } from './scientific-calculator-pro/scientific-calculator-pro.definition';
import { UNIT_CONVERTER_FEATURE } from './unit-converter/unit-converter.definition';
import { COMPOUND_INTEREST_FEATURE } from './compound-interest/compound-interest.definition';
import { QR_GENERATOR_FEATURE } from './qr-generator/qr-generator.definition';
import { LENGTH_CONVERTER_FEATURE } from './length-converter/length-converter.definition';
import { WEIGHT_CONVERTER_FEATURE } from './weight-converter/weight-converter.definition';
import { TEMPERATURE_CONVERTER_FEATURE } from './temperature-converter/temperature-converter.definition';
import { SPEED_CONVERTER_FEATURE } from './speed-converter/speed-converter.definition';
import { AREA_CONVERTER_FEATURE } from './area-converter/area-converter.definition';
import { VOLUME_CONVERTER_FEATURE } from './volume-converter/volume-converter.definition';
import { BYTES_CONVERTER_FEATURE } from './bytes-converter/bytes-converter.definition';
import { PERCENTAGE_CALCULATOR_FEATURE } from './percentage-calculator/percentage-calculator.definition';
import { PERCENTAGE_CHANGE_FEATURE } from './percentage-change/percentage-change.definition';
import { RATIO_CALCULATOR_FEATURE } from './ratio-calculator/ratio-calculator.definition';
import { CAGR_CALCULATOR_FEATURE } from './cagr-calculator/cagr-calculator.definition';
import { LOAN_CALCULATOR_FEATURE } from './loan-calculator/loan-calculator.definition';
import { EMI_CALCULATOR_FEATURE } from './emi-calculator/emi-calculator.definition';
import { DISCOUNT_CALCULATOR_FEATURE } from './discount-calculator/discount-calculator.definition';
import { TIP_CALCULATOR_FEATURE } from './tip-calculator/tip-calculator.definition';
import { TIME_CALCULATOR_FEATURE } from './time-calculator/time-calculator.definition';
import { DATE_DIFFERENCE_FEATURE } from './date-difference/date-difference.definition';
import { TIMEZONE_CONVERTER_FEATURE } from './timezone-converter/timezone-converter.definition';
import { RESOLUTION_CALCULATOR_FEATURE } from './resolution-calculator/resolution-calculator.definition';
import { SCIENTIFIC_CALCULATOR_FEATURE } from './scientific-calculator/scientific-calculator.definition';
import { SIMPLE_INTEREST_FEATURE } from './simple-interest/simple-interest.definition';
import { SIP_CALCULATOR_FEATURE } from './sip-calculator/sip-calculator.definition';
import { INFLATION_CALCULATOR_FEATURE } from './inflation-calculator/inflation-calculator.definition';
import { SAVINGS_GOAL_FEATURE } from './savings-goal/savings-goal.definition';
import { RULE_OF_72_FEATURE } from './rule-of-72/rule-of-72.definition';
import { UNIT_PRICE_FEATURE } from './unit-price/unit-price.definition';
import { VAT_CALCULATOR_FEATURE } from './vat-calculator/vat-calculator.definition';
import { AVERAGE_CALCULATOR_FEATURE } from './average-calculator/average-calculator.definition';
import { WEIGHTED_AVERAGE_FEATURE } from './weighted-average/weighted-average.definition';
import { PRIME_CHECKER_FEATURE } from './prime-checker/prime-checker.definition';
import { GCD_LCM_FEATURE } from './gcd-lcm/gcd-lcm.definition';
import { FACTORIAL_CALCULATOR_FEATURE } from './factorial-calculator/factorial-calculator.definition';
import { EXPONENT_CALCULATOR_FEATURE } from './exponent-calculator/exponent-calculator.definition';
import { LOGARITHM_CALCULATOR_FEATURE } from './logarithm-calculator/logarithm-calculator.definition';
import { MODULO_CALCULATOR_FEATURE } from './modulo-calculator/modulo-calculator.definition';
import { QUADRATIC_SOLVER_FEATURE } from './quadratic-solver/quadratic-solver.definition';
import { FRACTION_CALCULATOR_FEATURE } from './fraction-calculator/fraction-calculator.definition';
import { SPLIT_BILL_FEATURE } from './split-bill/split-bill.definition';
import { PROPORTION_CALCULATOR_FEATURE } from './proportion-calculator/proportion-calculator.definition';
import { MORTGAGE_CALCULATOR_FEATURE } from './mortgage-calculator/mortgage-calculator.definition';
import { WORLD_CLOCK_FEATURE } from './world-clock/world-clock.definition';
import { WIFI_QR_FEATURE } from './wifi-qr/wifi-qr.definition';
import { VCARD_QR_FEATURE } from './vcard-qr/vcard-qr.definition';
import { QR_SCANNER_FEATURE } from './qr-scanner/qr-scanner.definition';
import { BARCODE_GENERATOR_FEATURE } from './barcode-generator/barcode-generator.definition';
import { EAN_BARCODE_FEATURE } from './ean-barcode/ean-barcode.definition';
import { UPC_BARCODE_FEATURE } from './upc-barcode/upc-barcode.definition';
import { WEEK_NUMBER_FEATURE } from './week-number/week-number.definition';
import { ISO_8601_FORMATTER_FEATURE } from './iso-8601-formatter/iso-8601-formatter.definition';
import { RELATIVE_TIME_FEATURE } from './relative-time/relative-time.definition';
import { COUNTDOWN_TIMER_FEATURE } from './countdown-timer/countdown-timer.definition';
import { DURATION_CALCULATOR_FEATURE } from './duration-calculator/duration-calculator.definition';
import { WORKING_DAYS_FEATURE } from './working-days/working-days.definition';
import { ADD_DAYS_FEATURE } from './add-days/add-days.definition';
import { RANDOM_NUMBER_FEATURE } from './random-number/random-number.definition';
import { RANDOM_COLOR_FEATURE } from './random-color/random-color.definition';
import { RANDOM_NAME_FEATURE } from './random-name/random-name.definition';
import { RANDOM_PICKER_FEATURE } from './random-picker/random-picker.definition';
import { DICE_ROLLER_FEATURE } from './dice-roller/dice-roller.definition';
import { ROMAN_NUMERALS_FEATURE } from './roman-numerals/roman-numerals.definition';
import { NUMBER_TO_WORDS_FEATURE } from './number-to-words/number-to-words.definition';
import { AMOUNT_IN_WORDS_FEATURE } from './amount-in-words/amount-in-words.definition';
import { STOPWATCH_FEATURE } from './stopwatch/stopwatch.definition';
import { TIMER_FEATURE } from './timer/timer.definition';
import { POMODORO_TIMER_FEATURE } from './pomodoro-timer/pomodoro-timer.definition';
import { BMI_CALCULATOR_FEATURE } from './bmi-calculator/bmi-calculator.definition';
import { CALORIE_CALCULATOR_FEATURE } from './calorie-calculator/calorie-calculator.definition';
import { AGE_CALCULATOR_FEATURE } from './age-calculator/age-calculator.definition';
import { FUEL_COST_CALCULATOR_FEATURE } from './fuel-cost-calculator/fuel-cost-calculator.definition';
import { ELECTRICITY_COST_CALCULATOR_FEATURE } from './electricity-cost-calculator/electricity-cost-calculator.definition';
import { PACE_CALCULATOR_FEATURE } from './pace-calculator/pace-calculator.definition';
import { TONE_GENERATOR_FEATURE } from './tone-generator/tone-generator.definition';
import { NOISE_GENERATOR_FEATURE } from './noise-generator/noise-generator.definition';
import { METRONOME_FEATURE } from './metronome/metronome.definition';
import { SALARY_CALCULATOR_FEATURE } from './salary-calculator/salary-calculator.definition';
import { ROI_CALCULATOR_FEATURE } from './roi-calculator/roi-calculator.definition';
import { FREELANCE_RATE_CALCULATOR_FEATURE } from './freelance-rate-calculator/freelance-rate-calculator.definition';

export const UTILITIES_FEATURES: readonly FeatureEntry[] = [
  FILE_INSPECT_FEATURE,
  HASH_SHA256_FEATURE,
  FILE_SIZE_ANALYZER_FEATURE,
  BATCH_RENAME_FEATURE,
  DUPLICATE_FILES_FEATURE,
  FILE_COMPARE_FEATURE,
  FOLDER_INSPECTOR_FEATURE,
  ENCRYPT_FILE_FEATURE,
  DECRYPT_FILE_FEATURE,
  SCIENTIFIC_CALCULATOR_PRO_FEATURE,
  UNIT_CONVERTER_FEATURE,
  COMPOUND_INTEREST_FEATURE,
  QR_GENERATOR_FEATURE,
  LENGTH_CONVERTER_FEATURE,
  WEIGHT_CONVERTER_FEATURE,
  TEMPERATURE_CONVERTER_FEATURE,
  SPEED_CONVERTER_FEATURE,
  AREA_CONVERTER_FEATURE,
  VOLUME_CONVERTER_FEATURE,
  BYTES_CONVERTER_FEATURE,
  PERCENTAGE_CALCULATOR_FEATURE,
  PERCENTAGE_CHANGE_FEATURE,
  RATIO_CALCULATOR_FEATURE,
  CAGR_CALCULATOR_FEATURE,
  LOAN_CALCULATOR_FEATURE,
  EMI_CALCULATOR_FEATURE,
  DISCOUNT_CALCULATOR_FEATURE,
  TIP_CALCULATOR_FEATURE,
  TIME_CALCULATOR_FEATURE,
  DATE_DIFFERENCE_FEATURE,
  TIMEZONE_CONVERTER_FEATURE,
  RESOLUTION_CALCULATOR_FEATURE,
  SCIENTIFIC_CALCULATOR_FEATURE,
  SIMPLE_INTEREST_FEATURE,
  SIP_CALCULATOR_FEATURE,
  INFLATION_CALCULATOR_FEATURE,
  SAVINGS_GOAL_FEATURE,
  RULE_OF_72_FEATURE,
  UNIT_PRICE_FEATURE,
  VAT_CALCULATOR_FEATURE,
  AVERAGE_CALCULATOR_FEATURE,
  WEIGHTED_AVERAGE_FEATURE,
  PRIME_CHECKER_FEATURE,
  GCD_LCM_FEATURE,
  FACTORIAL_CALCULATOR_FEATURE,
  EXPONENT_CALCULATOR_FEATURE,
  LOGARITHM_CALCULATOR_FEATURE,
  MODULO_CALCULATOR_FEATURE,
  QUADRATIC_SOLVER_FEATURE,
  FRACTION_CALCULATOR_FEATURE,
  SPLIT_BILL_FEATURE,
  PROPORTION_CALCULATOR_FEATURE,
  MORTGAGE_CALCULATOR_FEATURE,
  WORLD_CLOCK_FEATURE,
  WIFI_QR_FEATURE,
  VCARD_QR_FEATURE,
  QR_SCANNER_FEATURE,
  BARCODE_GENERATOR_FEATURE,
  EAN_BARCODE_FEATURE,
  UPC_BARCODE_FEATURE,
  WEEK_NUMBER_FEATURE,
  ISO_8601_FORMATTER_FEATURE,
  RELATIVE_TIME_FEATURE,
  COUNTDOWN_TIMER_FEATURE,
  DURATION_CALCULATOR_FEATURE,
  WORKING_DAYS_FEATURE,
  ADD_DAYS_FEATURE,
  RANDOM_NUMBER_FEATURE,
  RANDOM_COLOR_FEATURE,
  RANDOM_NAME_FEATURE,
  RANDOM_PICKER_FEATURE,
  DICE_ROLLER_FEATURE,
  ROMAN_NUMERALS_FEATURE,
  NUMBER_TO_WORDS_FEATURE,
  AMOUNT_IN_WORDS_FEATURE,
  STOPWATCH_FEATURE,
  TIMER_FEATURE,
  POMODORO_TIMER_FEATURE,
  BMI_CALCULATOR_FEATURE,
  CALORIE_CALCULATOR_FEATURE,
  AGE_CALCULATOR_FEATURE,
  FUEL_COST_CALCULATOR_FEATURE,
  ELECTRICITY_COST_CALCULATOR_FEATURE,
  PACE_CALCULATOR_FEATURE,
  TONE_GENERATOR_FEATURE,
  NOISE_GENERATOR_FEATURE,
  METRONOME_FEATURE,
  SALARY_CALCULATOR_FEATURE,
  ROI_CALCULATOR_FEATURE,
  FREELANCE_RATE_CALCULATOR_FEATURE,
];
