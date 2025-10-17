import { LineType } from '../lines/line-type';
import type { LineInterface } from '../lines/line-interface';
import type { IdentificationLine } from '../lines/identification-line';
import type { InitialStateLine } from '../lines/initial-state-line';
import { Account } from '../statements/account';

export class AccountParser {
  parse(lines: LineInterface[]): Account {
    const identificationLine = this.getFirstLineOfType(lines, LineType.IDENTIFICATION) as IdentificationLine | null;
    const initialStateLine = this.getFirstLineOfType(lines, LineType.INITIAL_STATE) as InitialStateLine | null;

    return new Account(
      initialStateLine ? initialStateLine.account.name.value : '',
      identificationLine ? identificationLine.accountBic.value : '',
      identificationLine ? identificationLine.accountCompanyIdentificationNumber.value : '',
      initialStateLine ? initialStateLine.account.number.value : '',
      initialStateLine ? initialStateLine.account.currency.currencyCode : '',
      initialStateLine ? initialStateLine.account.country.countryCode : '',
      initialStateLine ? initialStateLine.account.description.value : ''
    );
  }

  private getFirstLineOfType(lines: LineInterface[], type: LineType): LineInterface | null {
    for (const line of lines) {
      if (line.type === type) {
        return line;
      }
    }
    return null;
  }
}