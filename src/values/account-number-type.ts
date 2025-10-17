import { validateStringLength } from '../helpers';

export class AccountNumberType {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 1, 'AccountNumberType');
    this.value = value;
  }
}