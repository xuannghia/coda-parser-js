import { validateStringLength } from '../helpers';

export class FileReference {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 10, 'FileReference');
    this.value = value.trim();
  }
}