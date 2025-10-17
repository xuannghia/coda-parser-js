import { validateStringLength } from '../helpers';

export class BankIdentificationNumber {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 3, 'BankIdentificationNumber');
    this.value = value.trim();
  }
}