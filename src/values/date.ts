import { validateStringLength, validateStringDigitOnly, formatDateString } from '../helpers';

export class Date {
  readonly value: Date;

  constructor(dateString: string) {
    validateStringLength(dateString, 6, 'Date');
    validateStringDigitOnly(dateString, 'Date');
    this.value = new Date(formatDateString(dateString));
  }
}