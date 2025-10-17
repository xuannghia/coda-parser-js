import type { LineInterface } from './line-interface';
import { LineType } from './line-type';
import type { Amount } from '../values/amount';

export class EndSummaryLine implements LineInterface {
  readonly type: LineType.END_SUMMARY = LineType.END_SUMMARY;
  readonly debetAmount: Amount;
  readonly creditAmount: Amount;

  constructor(debetAmount: Amount, creditAmount: Amount) {
    this.debetAmount = debetAmount;
    this.creditAmount = creditAmount;
  }
}