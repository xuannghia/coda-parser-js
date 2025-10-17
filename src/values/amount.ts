import { validateStringDigitOnly, validateStringLength } from '../helpers';

export class Amount {
  readonly value: number;

  constructor(amountAsString: string, includesSign = false) {
    validateStringDigitOnly(amountAsString, 'Amount');

    let negative = 1;
    if (includesSign) {
      validateStringLength(amountAsString, 16, 'Amount');

      negative = amountAsString.charAt(0) === '1' ? -1 : 1;
      amountAsString = amountAsString.substring(1, 16);
    } else {
      validateStringLength(amountAsString, 15, 'Amount');
    }

    this.value = (parseFloat(amountAsString) * negative) / 1000;
  }
}