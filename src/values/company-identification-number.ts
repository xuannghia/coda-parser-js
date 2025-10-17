import { validateStringLength } from '../helpers';

export class CompanyIdentificationNumber {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 11, 'CompanyIdentificationNumber');
    this.value = value.trim();
  }
}