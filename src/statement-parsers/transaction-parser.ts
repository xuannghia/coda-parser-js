import { LineType } from '../lines/line-type';
import type { LineInterface } from '../lines/line-interface';
import type { TransactionPart1Line } from '../lines/transaction-part1-line';
import type { TransactionPart2Line } from '../lines/transaction-part2-line';
import type { TransactionPart3Line } from '../lines/transaction-part3-line';
import type { InformationPart1Line } from '../lines/information-part1-line';
import type { InformationPart2Line } from '../lines/information-part2-line';
import type { InformationPart3Line } from '../lines/information-part3-line';
import { Transaction } from '../statements/transaction';
import { TransactionCode } from '../statements/transaction-code';
import { AccountOtherPartyParser } from './account-other-party-parser';
import type { Message } from '../values/message';
import type { SepaDirectDebit } from '../values/sepa-direct-debit';

export class TransactionParser {
  parse(lines: LineInterface[]): Transaction {
    const transactionPart1Line = this.getFirstLineOfType(lines, LineType.TRANSACTION_PART1) as TransactionPart1Line | null;

    if (!transactionPart1Line) {
      throw new Error('invalid transaction');
    }

    const valutaDate = transactionPart1Line.valutaDate.value;
    const transactionDate = transactionPart1Line.transactionDate.value;
    const amount = transactionPart1Line.amount.value;
    const statementSequence = transactionPart1Line.statementSequenceNumber.value;
    const transactionSequence = transactionPart1Line.sequenceNumber.value;
    const transactionSequenceDetail = transactionPart1Line.sequenceNumberDetail.value;

    let sepaDirectDebit: SepaDirectDebit | null = null;
    if (transactionPart1Line.messageOrStructuredMessage.structuredMessage) {
      sepaDirectDebit = transactionPart1Line.messageOrStructuredMessage.structuredMessage.sepaDirectDebit;
    }

    const transactionCode = TransactionCode.of(transactionPart1Line.transactionCode);
    const informationPart1Line = this.getFirstLineOfType(lines, LineType.INFORMATION_PART1) as InformationPart1Line | null;

    let structuredMessage = '';
    if (transactionPart1Line.messageOrStructuredMessage.structuredMessage &&
        transactionPart1Line.messageOrStructuredMessage.structuredMessage.structuredMessage) {
      structuredMessage = transactionPart1Line.messageOrStructuredMessage.structuredMessage.structuredMessage;
    } else if (informationPart1Line &&
               informationPart1Line.messageOrStructuredMessage.structuredMessage &&
               informationPart1Line.messageOrStructuredMessage.structuredMessage.structuredMessage) {
      structuredMessage = informationPart1Line.messageOrStructuredMessage.structuredMessage.structuredMessage;
    }

    const linesWithAccountInfo = this.filterLinesOfTypes(
      lines,
      [LineType.TRANSACTION_PART2, LineType.TRANSACTION_PART3]
    );

    const accountOtherPartyParser = new AccountOtherPartyParser();
    const account = accountOtherPartyParser.parse(linesWithAccountInfo);

    const message = this.constructMessage(lines);

    const transactionPart2Line = this.getFirstLineOfType(lines, LineType.TRANSACTION_PART2) as TransactionPart2Line | null;
    let clientReference = '';
    if (transactionPart2Line && transactionPart2Line.clientReference.value) {
      clientReference = transactionPart2Line.clientReference.value;
    }

    return new Transaction(
      account,
      statementSequence,
      transactionSequence,
      transactionSequenceDetail,
      transactionDate,
      valutaDate,
      amount,
      message,
      structuredMessage,
      sepaDirectDebit,
      transactionCode,
      clientReference
    );
  }

  filter(groupedTransactionLines: LineInterface[][]): LineInterface[][] {
    const filteredTransactionLines: LineInterface[][] = [];
    const transactionPart1LineType = LineType.TRANSACTION_PART1;

    for (let idx = 0; idx < groupedTransactionLines.length; idx++) {
      const transactionLines = groupedTransactionLines[idx];
      const transactionPart1Line = this.getFirstLineOfType(transactionLines, transactionPart1LineType) as TransactionPart1Line | null;

      if (!transactionPart1Line) {
        continue;
      }

      if ((transactionPart1Line.transactionCode.operation.value === '07' ||
           transactionPart1Line.transactionCode.type.value === '1' ||
           transactionPart1Line.transactionCode.type.value === '2') &&
          transactionPart1Line.globalizationCode.value > 0) {

        let nextTransactionPart1Line: TransactionPart1Line | null = null;
        for (let t = idx + 1; t < groupedTransactionLines.length; t++) {
          nextTransactionPart1Line = this.getFirstLineOfType(groupedTransactionLines[t], transactionPart1LineType) as TransactionPart1Line | null;
          if (nextTransactionPart1Line) {
            break;
          }
        }

        if (nextTransactionPart1Line &&
            (nextTransactionPart1Line.transactionCode.operation.value === '07' ||
             nextTransactionPart1Line.transactionCode.type.value === '5' ||
             nextTransactionPart1Line.transactionCode.type.value === '6' ||
             nextTransactionPart1Line.transactionCode.type.value === '7') &&
            nextTransactionPart1Line.globalizationCode.value < transactionPart1Line.globalizationCode.value) {
          continue;
        }
      }

      filteredTransactionLines.push(transactionLines);
    }

    return filteredTransactionLines;
  }

  private constructMessage(lines: LineInterface[]): string {
    const transactionLines = this.filterLinesOfTypes(
      lines,
      [LineType.TRANSACTION_PART1, LineType.TRANSACTION_PART2, LineType.TRANSACTION_PART3]
    );

    const messageBuilder: string[] = [];
    for (const line of transactionLines) {
      let msg: Message | null = null;
      if (line.type === LineType.TRANSACTION_PART1) {
        msg = (line as TransactionPart1Line).messageOrStructuredMessage.message;
      } else if (line.type === LineType.TRANSACTION_PART2) {
        msg = (line as TransactionPart2Line).message;
      } else if (line.type === LineType.TRANSACTION_PART3) {
        msg = (line as TransactionPart3Line).message;
      }
      if (msg) {
        messageBuilder.push(msg.value);
      }
    }

    if (messageBuilder.length === 0) {
      const transactionLine = this.getFirstLineOfType(lines, LineType.TRANSACTION_PART2) as TransactionPart2Line | null;
      if (transactionLine && transactionLine.clientReference.value) {
        messageBuilder.push(transactionLine.clientReference.value);
      }

      const informationLines = this.filterLinesOfTypes(
        lines,
        [LineType.INFORMATION_PART1, LineType.INFORMATION_PART2, LineType.INFORMATION_PART3]
      );

      if (messageBuilder.length > 0) {
        messageBuilder.push(' ');
      }
      for (const line of informationLines) {
        let msg: Message | null = null;
        if (line.type === LineType.INFORMATION_PART1) {
          msg = (line as InformationPart1Line).messageOrStructuredMessage.message;
        } else if (line.type === LineType.INFORMATION_PART2) {
          msg = (line as InformationPart2Line).message;
        } else if (line.type === LineType.INFORMATION_PART3) {
          msg = (line as InformationPart3Line).message;
        }
        if (msg) {
          messageBuilder.push(msg.value);
        }
      }
    }

    return messageBuilder.join('').trim();
  }

  private getFirstLineOfType(lines: LineInterface[], type: LineType): LineInterface | null {
    for (const line of lines) {
      if (line.type === type) {
        return line;
      }
    }
    return null;
  }

  private filterLinesOfTypes(lines: LineInterface[], types: LineType[]): LineInterface[] {
    const filteredLines: LineInterface[] = [];
    for (const line of lines) {
      if (types.includes(line.type)) {
        filteredLines.push(line);
      }
    }
    return filteredLines;
  }
}