import { LineType } from '../lines/line-type';
import type { LineInterface } from '../lines/line-interface';
import type { TransactionPart2Line } from '../lines/transaction-part2-line';
import type { TransactionPart3Line } from '../lines/transaction-part3-line';
import { AccountOtherParty } from '../statements/account-other-party';

export class AccountOtherPartyParser {
  parse(lines: LineInterface[]): AccountOtherParty {
    const transactionPart2Line = this.getFirstLineOfType(lines, LineType.TRANSACTION_PART2) as TransactionPart2Line | null;
    const transactionPart3Line = this.getFirstLineOfType(lines, LineType.TRANSACTION_PART3) as TransactionPart3Line | null;

    let bic = '';
    if (transactionPart2Line) {
      bic = transactionPart2Line.otherAccountBic.value;
    }

    let number = '';
    let name = '';
    let currency = '';
    if (transactionPart3Line) {
      name = transactionPart3Line.otherAccountName.value;
      number = transactionPart3Line.otherAccountNumberAndCurrency.value;
      if (number && number.length > 0) {
        const lastSpace = number.lastIndexOf(' ');
        if (lastSpace !== -1) {
          currency = number.substring(lastSpace).trim();
          number = number.substring(0, lastSpace).trim();
        }
      }
    }

    return new AccountOtherParty(name, bic, number, currency);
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