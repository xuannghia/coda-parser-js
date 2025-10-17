import { validateStringLength } from '../helpers';

export class AccountDescription {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 35, 'AccountDescription');
    this.value = value.trim();
  }
}