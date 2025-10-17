import { validateStringLength, validateStringDigitOnly } from '../helpers';
import { InvalidValueException } from '../exceptions/invalid-value-exception';

export class SequenceNumber {
  readonly value: number;

  constructor(sequenceNumber: string) {
    validateStringLength(sequenceNumber, 4, 'SequenceNumber');
    validateStringDigitOnly(sequenceNumber, 'SequenceNumber');

    const value = parseInt(sequenceNumber);
    if (value < 0) {
      throw new InvalidValueException('SequenceNumber', sequenceNumber, 'Value cannot be negative');
    }

    this.value = value;
  }
}