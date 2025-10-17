import { validateStringLength } from '../helpers';

export class TransactionReference {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 16, 'TransactionReference');
    this.value = value.trim();
  }
}