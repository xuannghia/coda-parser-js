import { validateStringLength, validateStringDigitOnly } from '../helpers';
import { InvalidValueException } from '../exceptions/invalid-value-exception';

export class PaperStatementSequenceNumber {
  readonly value: number;

  constructor(paperStatementSequenceNumber: string) {
    validateStringLength(paperStatementSequenceNumber, 3, 'PaperStatementSequenceNumber');
    validateStringDigitOnly(paperStatementSequenceNumber, 'PaperStatementSequenceNumber');

    const value = parseInt(paperStatementSequenceNumber);
    if (value < 0) {
      throw new InvalidValueException('PaperStatementSequenceNumber', paperStatementSequenceNumber, 'Value cannot be negative');
    }

    this.value = value;
  } 
}