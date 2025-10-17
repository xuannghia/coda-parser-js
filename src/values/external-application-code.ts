import { validateStringLength } from '../helpers';

export class ExternalApplicationCode {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 5, 'ExternalApplicationCode');
    this.value = value.trim();
  }
}