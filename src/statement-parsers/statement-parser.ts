import { LineType } from '../lines/line-type';
import type { LineInterface } from '../lines/line-interface';
import type { IdentificationLine } from '../lines/identification-line';
import type { InitialStateLine } from '../lines/initial-state-line';
import type { NewStateLine } from '../lines/new-state-line';
import type { MessageLine } from '../lines/message-line';
import type { HasSequenceNumber } from '../lines/has-sequence-number';
import type { HasTransactionCode } from '../lines/has-transaction-code';
import { Statement } from '../statements/statement';
import { Transaction } from '../statements/transaction';
import { MessageParser } from './message-parser';
import { AccountParser } from './account-parser';
import { TransactionParser } from './transaction-parser';

export class StatementParser {
  parse(lines: LineInterface[]): Statement {
    let date = '1990-01-01'
    const identificationLine = this.getFirstLineOfType(lines, LineType.IDENTIFICATION) as IdentificationLine | null;
    if (identificationLine) {
      date = identificationLine.creationDate.value;
    }

    let initialBalance = 0.0;
    let sequenceNumber = 0;
    const initialStateLine = this.getFirstLineOfType(lines, LineType.INITIAL_STATE) as InitialStateLine | null;
    if (initialStateLine) {
      initialBalance = initialStateLine.balance.value;
      sequenceNumber = initialStateLine.statementSequenceNumber.value;
    }

    let newBalance = 0.0;
    let newDate = '1990-01-01'
    const newStateLine = this.getFirstLineOfType(lines, LineType.NEW_STATE) as NewStateLine | null;
    if (newStateLine) {
      newBalance = newStateLine.balance.value;
      newDate = newStateLine.date.value;
    }

    const messageParser = new MessageParser();
    const informationalMessage = messageParser.parse(
      this.filterLinesOfTypes(lines, [LineType.MESSAGE]) as MessageLine[]
    );

    const accountParser = new AccountParser();
    const account = accountParser.parse(
      this.filterLinesOfTypes(lines, [LineType.IDENTIFICATION, LineType.INITIAL_STATE])
    );

    const transactionLines = this.groupTransactions(
      this.filterLinesOfTypes(lines, [
        LineType.TRANSACTION_PART1,
        LineType.TRANSACTION_PART2,
        LineType.TRANSACTION_PART3,
        LineType.INFORMATION_PART1,
        LineType.INFORMATION_PART2,
        LineType.INFORMATION_PART3
      ])
    );

    const transactionParser = new TransactionParser();
    const transactions: Transaction[] = [];
    for (const transactionLine of transactionParser.filter(transactionLines)) {
      transactions.push(transactionParser.parse(transactionLine));
    }

    return new Statement(
      date,
      account,
      sequenceNumber,
      initialBalance,
      newBalance,
      newDate,
      informationalMessage,
      transactions
    );
  }

  private groupTransactions(lines: LineInterface[]): LineInterface[][] {
    const transactions: LineInterface[][] = [];
    let idx = -1;
    let sequenceNumber = -1;
    let sequenceNumberDetail = -1;

    for (const line of lines) {
      if (!this.hasSequenceNumber(line)) {
        continue;
      }

      const hasSequenceNumber = line as HasSequenceNumber;

      let isCollectiveTransaction = false;
      let isTotalizedDetail = false;
      if (this.hasTransactionCode(line)) {
        const hasTransactionCode = line as HasTransactionCode;
        const transactionCode = hasTransactionCode.transactionCode;
        isCollectiveTransaction = transactionCode.operation.value === '07';
        isTotalizedDetail = line.type === LineType.TRANSACTION_PART1 &&
          (transactionCode.type.value === '5' ||
           transactionCode.type.value === '6' ||
           transactionCode.type.value === '7');
      }

      if (transactions.length === 0 ||
          sequenceNumber !== hasSequenceNumber.sequenceNumber.value ||
          (isCollectiveTransaction && sequenceNumberDetail !== hasSequenceNumber.sequenceNumberDetail.value) ||
          (isTotalizedDetail && sequenceNumberDetail !== hasSequenceNumber.sequenceNumberDetail.value)) {
        sequenceNumber = hasSequenceNumber.sequenceNumber.value;
        sequenceNumberDetail = hasSequenceNumber.sequenceNumberDetail.value;
        idx += 1;
        transactions.push([]);
      }

      transactions[idx].push(line);
    }

    return transactions;
  }

  private getFirstLineOfType(lines: LineInterface[], type: LineType): LineInterface | null {
    for (const line of lines) {
      if (line.type === type) {
        return line;
      }
    }
    return null;
  }

  private filterLinesOfTypes<T extends LineInterface>(lines: LineInterface[], types: LineType[]): T[] {
    const filteredLines: T[] = [];
    for (const line of lines) {
      if (types.includes(line.type)) {
        filteredLines.push(line as T);
      }
    }
    return filteredLines;
  }

  private hasSequenceNumber(line: LineInterface) {
    return 'sequenceNumber' in line && 'sequenceNumberDetail' in line;
  }

  private hasTransactionCode(line: LineInterface) {
    return 'transactionCode' in line;
  }
}