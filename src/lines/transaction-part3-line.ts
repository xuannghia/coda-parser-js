import type { LineInterface } from './line-interface';
import type { HasSequenceNumber } from './has-sequence-number';
import { LineType } from './line-type';
import type { SequenceNumber } from '../values/sequence-number';
import type { SequenceNumberDetail } from '../values/sequence-number-detail';
import type { AccountFull } from '../values/account-full';
import type { AccountName } from '../values/account-name';
import type { Message } from '../values/message';

export class TransactionPart3Line implements LineInterface, HasSequenceNumber {
  readonly type: LineType.TRANSACTION_PART3 = LineType.TRANSACTION_PART3;
  readonly sequenceNumber: SequenceNumber;
  readonly sequenceNumberDetail: SequenceNumberDetail;
  readonly otherAccountNumberAndCurrency: AccountFull;
  readonly otherAccountName: AccountName;
  readonly message: Message;

  constructor(
    sequenceNumber: SequenceNumber,
    sequenceNumberDetail: SequenceNumberDetail,
    otherAccountNumberAndCurrency: AccountFull,
    otherAccountName: AccountName,
    message: Message
  ) {
    this.sequenceNumber = sequenceNumber;
    this.sequenceNumberDetail = sequenceNumberDetail;
    this.otherAccountNumberAndCurrency = otherAccountNumberAndCurrency;
    this.otherAccountName = otherAccountName;
    this.message = message;
  }
}