import type { LineInterface } from './line-interface';
import type { HasSequenceNumber } from './has-sequence-number';
import { LineType } from './line-type';
import type { SequenceNumber } from '../values/sequence-number';
import type { SequenceNumberDetail } from '../values/sequence-number-detail';
import type { Message } from '../values/message';
import type { ClientReference } from '../values/client-reference';
import type { Bic } from '../values/bic';
import type { TransactionCodeType } from '../values/transaction-code-type';
import type { IsoReasonReturnCode } from '../values/iso-reason-return-code';
import type { CategoryPurpose } from '../values/category-purpose';
import type { Purpose } from '../values/purpose';

export class TransactionPart2Line implements LineInterface, HasSequenceNumber {
  readonly type: LineType.TRANSACTION_PART2 = LineType.TRANSACTION_PART2;
  readonly sequenceNumber: SequenceNumber;
  readonly sequenceNumberDetail: SequenceNumberDetail;
  readonly message: Message;
  readonly clientReference: ClientReference;
  readonly otherAccountBic: Bic;
  readonly transactionType: TransactionCodeType;
  readonly isoReasonReturnCode: IsoReasonReturnCode;
  readonly categoryPurpose: CategoryPurpose;
  readonly purpose: Purpose;

  constructor(
    sequenceNumber: SequenceNumber,
    sequenceNumberDetail: SequenceNumberDetail,
    message: Message,
    clientReference: ClientReference,
    otherAccountBic: Bic,
    transactionType: TransactionCodeType,
    isoReasonReturnCode: IsoReasonReturnCode,
    categoryPurpose: CategoryPurpose,
    purpose: Purpose
  ) {
    this.sequenceNumber = sequenceNumber;
    this.sequenceNumberDetail = sequenceNumberDetail;
    this.message = message;
    this.clientReference = clientReference;
    this.otherAccountBic = otherAccountBic;
    this.transactionType = transactionType;
    this.isoReasonReturnCode = isoReasonReturnCode;
    this.categoryPurpose = categoryPurpose;
    this.purpose = purpose;
  }
}