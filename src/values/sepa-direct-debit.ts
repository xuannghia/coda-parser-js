import { validateStringMultipleLengths, getTrimmedData } from '../helpers';
import { DateString } from './date';

export class SepaDirectDebit {
  private readonly settlementDate: DateString;
  private readonly type: number;
  private readonly scheme: number;
  private readonly paidReason: number;
  private readonly creditorIdentificationCode: string;
  private readonly mandateReference: string;

  constructor(value: string) {
    validateStringMultipleLengths(value, [50, 70], 'SepaDirectDebit');

    this.settlementDate = new DateString(value.substring(0, 6));
    this.type = parseInt(value.substring(6, 7));
    this.scheme = parseInt(value.substring(7, 8));
    this.paidReason = parseInt(value.substring(8, 9));
    this.creditorIdentificationCode = getTrimmedData(value, 9, 35);
    this.mandateReference = getTrimmedData(value, 44); // 35
  }

  getSettlementDate(): DateString {
    return this.settlementDate;
  }

  getType(): number {
    return this.type;
  }

  getScheme(): number {
    return this.scheme;
  }

  getPaidReason(): number {
    return this.paidReason;
  }

  getCreditorIdentificationCode(): string {
    return this.creditorIdentificationCode;
  }

  getMandateReference(): string {
    return this.mandateReference;
  }
}