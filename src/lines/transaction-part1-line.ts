import type { LineInterface } from './line-interface';
import type { HasTransactionCode } from './has-transaction-code';
import type { HasSequenceNumber } from './has-sequence-number';
import { LineType } from './line-type';
import type { SequenceNumber } from '../values/sequence-number';
import type { SequenceNumberDetail } from '../values/sequence-number-detail';
import type { BankReference } from '../values/bank-reference';
import type { Amount } from '../values/amount';
import type { DateString } from '../values/date';
import type { TransactionCode } from '../values/transaction-code';
import type { MessageOrStructuredMessage } from '../values/message-or-structured-message';
import type { StatementSequenceNumber } from '../values/statement-sequence-number';
import type { GlobalizationCode } from '../values/globalization-code';

export class TransactionPart1Line implements LineInterface, HasTransactionCode, HasSequenceNumber {
  readonly type: LineType.TRANSACTION_PART1 = LineType.TRANSACTION_PART1;
  readonly sequenceNumber: SequenceNumber;
  readonly sequenceNumberDetail: SequenceNumberDetail;
  readonly bankReference: BankReference;
  readonly amount: Amount;
  readonly valutaDate: DateString;
  readonly transactionCode: TransactionCode;
  readonly messageOrStructuredMessage: MessageOrStructuredMessage;
  readonly transactionDate: DateString;
  readonly statementSequenceNumber: StatementSequenceNumber;
  readonly globalizationCode: GlobalizationCode;

  constructor(
    sequenceNumber: SequenceNumber,
    sequenceNumberDetail: SequenceNumberDetail,
    bankReference: BankReference,
    amount: Amount,
    valutaDate: DateString,
    transactionCode: TransactionCode,
    messageOrStructuredMessage: MessageOrStructuredMessage,
    transactionDate: DateString,
    statementSequenceNumber: StatementSequenceNumber,
    globalizationCode: GlobalizationCode
  ) {
    this.sequenceNumber = sequenceNumber;
    this.sequenceNumberDetail = sequenceNumberDetail;
    this.bankReference = bankReference;
    this.amount = amount;
    this.valutaDate = valutaDate;
    this.transactionCode = transactionCode;
    this.messageOrStructuredMessage = messageOrStructuredMessage;
    this.transactionDate = transactionDate;
    this.statementSequenceNumber = statementSequenceNumber;
    this.globalizationCode = globalizationCode;
  }
}