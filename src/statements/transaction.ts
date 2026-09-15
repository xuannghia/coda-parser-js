import type { AccountOtherParty } from './account-other-party';
import type { TransactionCode } from './transaction-code';
import type { SepaDirectDebit } from '../values/sepa-direct-debit';

export class Transaction {
  readonly account: AccountOtherParty;
  readonly statementSequence: number;
  readonly transactionSequence: number;
  readonly transactionSequenceDetail: number;
  readonly transactionDate: string;
  readonly valutaDate: string;
  readonly amount: number;
  readonly message: string;
  readonly structuredMessage: string;
  readonly sepaDirectDebit: SepaDirectDebit | null;
  readonly transactionCode: TransactionCode;
  readonly clientReference: string;
  /** Bank-assigned reference from record 21; the bank's own transaction id. */
  readonly bankReference: string;

  constructor(
    account: AccountOtherParty,
    statementSequence: number,
    transactionSequence: number,
    transactionSequenceDetail: number,
    transactionDate: string,
    valutaDate: string,
    amount: number,
    message: string,
    structuredMessage: string,
    sepaDirectDebit: SepaDirectDebit | null,
    transactionCode: TransactionCode,
    clientReference: string,
    bankReference: string
  ) {
    this.account = account;
    this.statementSequence = statementSequence;
    this.transactionSequence = transactionSequence;
    this.transactionSequenceDetail = transactionSequenceDetail;
    this.transactionDate = transactionDate;
    this.valutaDate = valutaDate;
    this.amount = amount;
    this.message = message;
    this.structuredMessage = structuredMessage;
    this.sepaDirectDebit = sepaDirectDebit;
    this.transactionCode = transactionCode;
    this.clientReference = clientReference;
    this.bankReference = bankReference;
  }
}