import { validateStringLength, validateStringDigitOnly } from '../helpers';

export class StatementSequenceNumber {
  readonly value: number;

  constructor(value: string) {
    validateStringLength(value, 3, 'StatementSequenceNumber');
    validateStringDigitOnly(value, 'StatementSequenceNumber');

    this.value = parseInt(value);
  }
}