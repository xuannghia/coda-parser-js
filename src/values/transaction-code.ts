import { validateStringLength, validateStringDigitOnly } from '../helpers';
import { TransactionCodeFamily } from './transaction-code-family';
import { TransactionCodeType } from './transaction-code-type';
import { TransactionCodeOperation } from './transaction-code-operation';
import { TransactionCodeCategory } from './transaction-code-category';

export class TransactionCode {
  readonly family: TransactionCodeFamily;
  readonly type: TransactionCodeType;
  readonly operation: TransactionCodeOperation;
  readonly category: TransactionCodeCategory;

  constructor(value: string) {
    validateStringLength(value, 8, 'TransactionCode');
    validateStringDigitOnly(value, 'TransactionCode');

    this.type = new TransactionCodeType(value.substring(0, 1));
    this.family = new TransactionCodeFamily(value.substring(1, 3));
    this.operation = new TransactionCodeOperation(value.substring(3, 5));
    this.category = new TransactionCodeCategory(value.substring(5, 8));
  }
}