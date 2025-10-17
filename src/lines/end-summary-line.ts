import type { LineInterface } from './line-interface';
import { LineType } from './line-type';
import type { Amount } from '../values/amount';

export class EndSummaryLine implements LineInterface {
  readonly type: LineType.END_SUMMARY = LineType.END_SUMMARY;
  readonly debitAmount: Amount;
  readonly creditAmount: Amount;

  constructor(debitAmount: Amount, creditAmount: Amount) {
    this.debitAmount = debitAmount;
    this.creditAmount = creditAmount;
  }
}