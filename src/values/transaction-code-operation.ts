import { validateStringLength } from '../helpers';

export class TransactionCodeOperation {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 2, 'TransactionCodeOperation');
    this.value = value;
  }
}