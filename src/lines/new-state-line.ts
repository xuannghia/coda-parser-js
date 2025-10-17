import type { LineInterface } from './line-interface';
import { LineType } from './line-type';
import type { StatementSequenceNumber } from '../values/statement-sequence-number';
import type { AccountFull } from '../values/account-full';
import type { Amount } from '../values/amount';
import type { DateString } from '../values/date';

export class NewStateLine implements LineInterface {
  readonly type: LineType.NEW_STATE = LineType.NEW_STATE;
  readonly statementSequenceNumber: StatementSequenceNumber;
  readonly account: AccountFull;
  readonly balance: Amount;
  readonly date: DateString;

  constructor(
    statementSequenceNumber: StatementSequenceNumber,
    account: AccountFull,
    balance: Amount,
    date: DateString
  ) {
    this.statementSequenceNumber = statementSequenceNumber;
    this.account = account;
    this.balance = balance;
    this.date = date;
  }
}