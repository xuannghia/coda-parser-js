import { validateStringLength, validateStringDigitOnly } from '../helpers';
import { InvalidValueException } from '../exceptions/invalid-value-exception';

export class SequenceNumberDetail {
  readonly value: number;

  constructor(sequenceNumberDetail: string) {
    validateStringLength(sequenceNumberDetail, 4, 'SequenceNumberDetail');
    validateStringDigitOnly(sequenceNumberDetail, 'SequenceNumberDetail');

    const value = parseInt(sequenceNumberDetail);
    if (value < 0) {
      throw new InvalidValueException('SequenceNumberDetail', sequenceNumberDetail, 'Value cannot be negative');
    }

    this.value = value;
  }
}