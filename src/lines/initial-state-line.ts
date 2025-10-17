import type { LineInterface } from './line-interface';
import { LineType } from './line-type';
import type { PaperStatementSequenceNumber } from '../values/paper-statement-sequence-number';
import type { StatementSequenceNumber } from '../values/statement-sequence-number';
import type { Account } from '../values/account';
import type { Amount } from '../values/amount';
import type { DateString } from '../values/date';

export class InitialStateLine implements LineInterface {
  readonly type: LineType.INITIAL_STATE = LineType.INITIAL_STATE;
  readonly paperStatementSequenceNumber: PaperStatementSequenceNumber;
  readonly statementSequenceNumber: StatementSequenceNumber;
  readonly account: Account;
  readonly balance: Amount;
  readonly date: DateString;

  constructor(
    paperStatementSequenceNumber: PaperStatementSequenceNumber,
    statementSequenceNumber: StatementSequenceNumber,
    account: Account,
    balance: Amount,
    date: DateString
  ) {
    this.paperStatementSequenceNumber = paperStatementSequenceNumber;
    this.statementSequenceNumber = statementSequenceNumber;
    this.account = account;
    this.balance = balance;
    this.date = date;
  }
}