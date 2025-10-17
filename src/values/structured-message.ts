import { validateStringMultipleLengths } from '../helpers';
import { TransactionCode } from './transaction-code';
import { SepaDirectDebit } from './sepa-direct-debit';

export class StructuredMessage {
  readonly structuredMessageType: string;
  readonly structuredMessage: string = '';
  readonly structuredMessageFull: string;
  readonly sepaDirectDebit: SepaDirectDebit | null = null;

  constructor(value: string, transactionCode: TransactionCode) {
    validateStringMultipleLengths(value, [53, 73], 'StructuredMessage');

    this.structuredMessageType = value.substring(0, 3);
    this.structuredMessageFull = value.substring(3);

    if (this.structuredMessageType === '101' || this.structuredMessageType === '102') {
      this.structuredMessage = this.structuredMessageFull.substring(0, 12);
    } else if (this.structuredMessageType === '105' && this.structuredMessageFull.length >= 57) {
      this.structuredMessage = this.structuredMessageFull.substring(45, 57); // is start position 42 or 45?
    } else if (this.structuredMessageType === '127' && transactionCode.family.value === '05') {
      this.sepaDirectDebit = new SepaDirectDebit(this.structuredMessageFull);
    }
  }
}