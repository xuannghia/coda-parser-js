export class Account {
  readonly name: string;
  readonly bic: string;
  readonly companyIdentificationNumber: string;
  readonly number: string;
  readonly currencyCode: string;
  readonly countryCode: string;
  readonly description: string;

  constructor(
    name: string,
    bic: string,
    companyIdentificationNumber: string,
    number: string,
    currencyCode: string,
    countryCode: string,
    description: string
  ) {
    this.name = name;
    this.bic = bic;
    this.companyIdentificationNumber = companyIdentificationNumber;
    this.number = number;
    this.currencyCode = currencyCode;
    this.countryCode = countryCode;
    this.description = description;
  }
}