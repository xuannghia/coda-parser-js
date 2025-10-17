import { validateStringMultipleLengths } from '../helpers';

export class AccountName {
  readonly value: string;

  constructor(value: string) {
    validateStringMultipleLengths(value, [26, 35], 'AccountName');
    this.value = value.trim();
  }
}