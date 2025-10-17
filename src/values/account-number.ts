export class AccountNumber {
  readonly value: string;
  readonly isIbanNumber: boolean;

  constructor(value: string, isIbanNumber: boolean) {
    this.value = value;
    this.isIbanNumber = isIbanNumber;
  }
}