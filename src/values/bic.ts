import { validateStringLength } from '../helpers';

export class Bic {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 11, 'Bic');
    this.value = value.trim();
  }
}