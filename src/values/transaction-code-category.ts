import { validateStringLength } from '../helpers';

export class TransactionCodeCategory {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 3, 'TransactionCodeCategory');
    this.value = value;
  }
}