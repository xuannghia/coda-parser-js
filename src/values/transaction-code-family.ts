import { validateStringLength, validateStringDigitOnly } from '../helpers';

export class TransactionCodeFamily {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 2, 'TransactionCodeFamily');
    validateStringDigitOnly(value, 'TransactionCodeFamily');

    this.value = value;
  }
}