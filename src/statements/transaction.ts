import type { AccountOtherParty } from './account-other-party';
import type { TransactionCode } from './transaction-code';
import type { SepaDirectDebit } from '../values/sepa-direct-debit';
import type { DateString } from '../values/date';

export class Transaction {
  readonly account: AccountOtherParty;
  readonly statementSequence: number;
  readonly transactionSequence: number;
  readonly transactionSequenceDetail: number;
  readonly transactionDate: DateString;
  readonly valutaDate: DateString;
  readonly amount: number;
  readonly message: string;
  readonly structuredMessage: string;
  readonly sepaDirectDebit: SepaDirectDebit;
  readonly transactionCode: TransactionCode;
  readonly clientReference: string;

  constructor(
    account: AccountOtherParty,
    statementSequence: number,
    transactionSequence: number,
    transactionSequenceDetail: number,
    transactionDate: DateString,
    valutaDate: DateString,
    amount: number,
    message: string,
    structuredMessage: string,
    sepaDirectDebit: SepaDirectDebit,
    transactionCode: TransactionCode,
    clientReference: string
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
  }
}