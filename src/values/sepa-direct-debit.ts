import { validateStringMultipleLengths, getTrimmedData } from '../helpers';
import { DateString } from './date';

export class SepaDirectDebit {
  readonly settlementDate: DateString;
  readonly type: number;
  readonly scheme: number;
  readonly paidReason: number;
  readonly creditorIdentificationCode: string;
  readonly mandateReference: string;

  constructor(value: string) {
    validateStringMultipleLengths(value, [50, 70], 'SepaDirectDebit');

    this.settlementDate = new DateString(value.substring(0, 6));
    this.type = parseInt(value.substring(6, 7));
    this.scheme = parseInt(value.substring(7, 8));
    this.paidReason = parseInt(value.substring(8, 9));
    this.creditorIdentificationCode = getTrimmedData(value, 9, 35);
    this.mandateReference = getTrimmedData(value, 44);
  }
}