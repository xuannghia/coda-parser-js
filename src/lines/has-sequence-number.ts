import type { SequenceNumber } from '../values/sequence-number';
import type { SequenceNumberDetail } from '../values/sequence-number-detail';

export interface HasSequenceNumber {
  sequenceNumber: SequenceNumber;
  sequenceNumberDetail: SequenceNumberDetail;
}