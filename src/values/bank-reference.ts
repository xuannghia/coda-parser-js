import { validateStringLength } from '../helpers';

export class BankReference {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 21, 'BankReference');
    this.value = value.trim();
  }
}