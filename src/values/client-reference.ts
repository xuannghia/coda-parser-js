import { validateStringLength } from '../helpers';

export class ClientReference {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 35, 'ClientReference');
    this.value = value.trim();
  }
}