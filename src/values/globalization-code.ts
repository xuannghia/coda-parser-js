import { validateStringLength } from '../helpers';

export class GlobalizationCode {
  readonly value: number;

  constructor(value: string) {
    validateStringLength(value, 1, 'GlobalizationCode');
    this.value = parseInt(value);
  }
}