import { validateStringLength } from '../helpers';

export class TransactionCodeType {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 1, 'TransactionCodeType');
    this.value = value;
  }
}