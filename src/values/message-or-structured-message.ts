import { validateStringMultipleLengths } from '../helpers';
import { StructuredMessage } from './structured-message';
import { Message } from './message';
import { TransactionCode } from './transaction-code';

export class MessageOrStructuredMessage {
  readonly structuredMessage: StructuredMessage | null;
  readonly message: Message | null;

  constructor(value: string, transactionCode: TransactionCode) {
    validateStringMultipleLengths(value, [54, 74], 'MessageOrStructuredMessage');

    const hasStructuredMessage = value.startsWith('1');

    if (hasStructuredMessage) {
      this.structuredMessage = new StructuredMessage(value.substring(1), transactionCode);
      this.message = null;
    } else {
      this.structuredMessage = null;
      this.message = new Message(value.substring(1));
    }
  }
}