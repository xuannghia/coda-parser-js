export class AccountOtherParty {
  readonly name: string;
  readonly bic: string;
  readonly number: string;
  readonly currencyCode: string;

  constructor(name: string, bic: string, number: string, currencyCode: string) {
    this.name = name;
    this.bic = bic;
    this.number = number;
    this.currencyCode = currencyCode;
  }
}