import { validateStringLength, validateStringDigitOnly, formatDateString } from '../helpers';

export class DateString {
  readonly value: string;

  constructor(dateString: string) {
    validateStringLength(dateString, 6, 'Date');
    validateStringDigitOnly(dateString, 'Date');
    this.value = formatDateString(dateString);
  }
}