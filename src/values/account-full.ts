import { validateStringLength } from '../helpers';

export class AccountFull {
  private readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 37, 'AccountFull');
    this.value = value.trim();
  }

  getValue(): string {
    return this.value;
  }
}