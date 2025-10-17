import { validateStringLength } from '../helpers';

export class IsoReasonReturnCode {
  readonly value: string;

  constructor(value: string) {
    validateStringLength(value, 4, 'IsoReasonReturnCode');
    this.value = value.trim();
  }
}