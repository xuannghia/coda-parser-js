import { validateStringLength } from '../helpers';

export class Purpose {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 4, 'Purpose');
    this.value = value.trim();
  }
}