import { validateStringLength } from '../helpers';

export class RelatedReference {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 16, 'RelatedReference');
    this.value = value.trim();
  }
}