import { validateStringLength } from '../helpers';

export class CategoryPurpose {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 4, 'CategoryPurpose');
    this.value = value.trim();
  }
}