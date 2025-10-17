import { TransactionCode as ValueTransactionCode } from '../values/transaction-code';

export class TransactionCode {
  readonly family: string;
  readonly type: string;
  readonly operation: string;
  readonly category: string;

  constructor(family: string, type: string, operation: string, category: string) {
    this.family = family;
    this.type = type;
    this.operation = operation;
    this.category = category;
  }

  static of(transactionCode: ValueTransactionCode): TransactionCode {
    return new TransactionCode(
      transactionCode.family.value,
      transactionCode.type.value,
      transactionCode.operation.value,
      transactionCode.category.value
    );
  }
}