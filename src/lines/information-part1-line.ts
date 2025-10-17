import type { LineInterface } from './line-interface';
import type { HasTransactionCode } from './has-transaction-code';
import type { HasSequenceNumber } from './has-sequence-number';
import { LineType } from './line-type';
import type { SequenceNumber } from '../values/sequence-number';
import type { SequenceNumberDetail } from '../values/sequence-number-detail';
import type { BankReference } from '../values/bank-reference';
import type { TransactionCode } from '../values/transaction-code';
import type { MessageOrStructuredMessage } from '../values/message-or-structured-message';

export class InformationPart1Line implements LineInterface, HasTransactionCode, HasSequenceNumber {
  readonly type: LineType.INFORMATION_PART1 = LineType.INFORMATION_PART1;
  readonly sequenceNumber: SequenceNumber;
  readonly sequenceNumberDetail: SequenceNumberDetail;
  readonly bankReference: BankReference;
  readonly transactionCode: TransactionCode;
  readonly messageOrStructuredMessage: MessageOrStructuredMessage;

  constructor(
    sequenceNumber: SequenceNumber,
    sequenceNumberDetail: SequenceNumberDetail,
    bankReference: BankReference,
    transactionCode: TransactionCode,
    messageOrStructuredMessage: MessageOrStructuredMessage
  ) {
    this.sequenceNumber = sequenceNumber;
    this.sequenceNumberDetail = sequenceNumberDetail;
    this.bankReference = bankReference;
    this.transactionCode = transactionCode;
    this.messageOrStructuredMessage = messageOrStructuredMessage;
  }
}