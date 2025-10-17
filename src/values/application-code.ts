import { validateStringLength } from '../helpers';

export class ApplicationCode {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 2, 'ApplicationCode');
    this.value = value.trim();
  }
}