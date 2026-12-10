import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { INVOICE_GENERATOR_FEATURE } from './invoice-generator/invoice-generator.definition';
import { RECEIPT_GENERATOR_FEATURE } from './receipt-generator/receipt-generator.definition';
import { QUOTE_GENERATOR_FEATURE } from './quote-generator/quote-generator.definition';
import { BILL_GENERATOR_FEATURE } from './bill-generator/bill-generator.definition';
import { EXPENSE_REPORT_FEATURE } from './expense-report/expense-report.definition';
import { PACKING_SLIP_FEATURE } from './packing-slip/packing-slip.definition';
import { PROFIT_MARGIN_FEATURE } from './profit-margin/profit-margin.definition';
import { MARKUP_CALCULATOR_FEATURE } from './markup-calculator/markup-calculator.definition';
import { BREAK_EVEN_CALCULATOR_FEATURE } from './break-even-calculator/break-even-calculator.definition';
import { REVENUE_CALCULATOR_FEATURE } from './revenue-calculator/revenue-calculator.definition';
import { COMMISSION_CALCULATOR_FEATURE } from './commission-calculator/commission-calculator.definition';
import { ROAS_CALCULATOR_FEATURE } from './roas-calculator/roas-calculator.definition';
import { CONVERSION_RATE_FEATURE } from './conversion-rate/conversion-rate.definition';
import { CTR_CALCULATOR_FEATURE } from './ctr-calculator/ctr-calculator.definition';
import { CPM_CALCULATOR_FEATURE } from './cpm-calculator/cpm-calculator.definition';
import { CPC_CALCULATOR_FEATURE } from './cpc-calculator/cpc-calculator.definition';
import { INVOICE_HOURS_FEATURE } from './invoice-hours/invoice-hours.definition';
import { PURCHASE_ORDER_FEATURE } from './purchase-order/purchase-order.definition';
import { PROFORMA_INVOICE_FEATURE } from './proforma-invoice/proforma-invoice.definition';
import { CREDIT_NOTE_FEATURE } from './credit-note/credit-note.definition';

export const BUSINESS_FEATURES: readonly FeatureEntry[] = [
  INVOICE_GENERATOR_FEATURE,
  RECEIPT_GENERATOR_FEATURE,
  QUOTE_GENERATOR_FEATURE,
  BILL_GENERATOR_FEATURE,
  EXPENSE_REPORT_FEATURE,
  PACKING_SLIP_FEATURE,
  PROFIT_MARGIN_FEATURE,
  MARKUP_CALCULATOR_FEATURE,
  BREAK_EVEN_CALCULATOR_FEATURE,
  REVENUE_CALCULATOR_FEATURE,
  COMMISSION_CALCULATOR_FEATURE,
  ROAS_CALCULATOR_FEATURE,
  CONVERSION_RATE_FEATURE,
  CTR_CALCULATOR_FEATURE,
  CPM_CALCULATOR_FEATURE,
  CPC_CALCULATOR_FEATURE,
  INVOICE_HOURS_FEATURE,
  PURCHASE_ORDER_FEATURE,
  PROFORMA_INVOICE_FEATURE,
  CREDIT_NOTE_FEATURE,
];
