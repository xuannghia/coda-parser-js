import type { LineInterface } from './line-interface';
import type { HasSequenceNumber } from './has-sequence-number';
import { LineType } from './line-type';
import type { SequenceNumber } from '../values/sequence-number';
import type { SequenceNumberDetail } from '../values/sequence-number-detail';
import type { Message } from '../values/message';

export class InformationPart3Line implements LineInterface, HasSequenceNumber {
  readonly type: LineType.INFORMATION_PART3 = LineType.INFORMATION_PART3;
  readonly sequenceNumber: SequenceNumber;
  readonly sequenceNumberDetail: SequenceNumberDetail;
  readonly message: Message;

  constructor(
    sequenceNumber: SequenceNumber,
    sequenceNumberDetail: SequenceNumberDetail,
    message: Message
  ) {
    this.sequenceNumber = sequenceNumber;
    this.sequenceNumberDetail = sequenceNumberDetail;
    this.message = message;
  }
}