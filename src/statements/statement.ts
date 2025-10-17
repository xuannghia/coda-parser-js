import type { Account } from './account';
import type { Transaction } from './transaction';

export class Statement {
  readonly date: string;
  readonly account: Account;
  readonly sequenceNumber: number;
  readonly initialBalance: number;
  readonly newBalance: number;
  readonly newDate: string;
  readonly informationalMessage: string;
  readonly transactions: Transaction[];

  constructor(
    date: string,
    account: Account,
    sequenceNumber: number,
    initialBalance: number,
    newBalance: number,
    newDate: string,
    informationalMessage: string,
    transactions: Transaction[]
  ) {
    this.date = date;
    this.account = account;
    this.sequenceNumber = sequenceNumber;
    this.initialBalance = initialBalance;
    this.newBalance = newBalance;
    this.newDate = newDate;
    this.informationalMessage = informationalMessage;
    this.transactions = transactions;
  }
}