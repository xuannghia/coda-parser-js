import { validateStringLength } from '../helpers';

export class AccountFull {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 37, 'AccountFull');
    this.value = value.trim();
  }
}