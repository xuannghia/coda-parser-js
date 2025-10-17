import { TransactionPart1Line } from "../lines/transaction-part1-line";
import { SequenceNumber } from "../values/sequence-number";
import { SequenceNumberDetail } from "../values/sequence-number-detail";
import { BankReference } from "../values/bank-reference";
import { Amount } from "../values/amount";
import { DateString } from "../values/date";
import { TransactionCode } from "../values/transaction-code";
import { MessageOrStructuredMessage } from "../values/message-or-structured-message";
import { StatementSequenceNumber } from "../values/statement-sequence-number";
import { GlobalizationCode } from "../values/globalization-code";
import type { LineParserInterface } from "./line-parser-interface";

export class TransactionPart1LineParser implements LineParserInterface {
  parse(line: string): TransactionPart1Line {
    const transactionCode = new TransactionCode(line.substring(53, 61));

    return new TransactionPart1Line(
      new SequenceNumber(line.substring(2, 6)),
      new SequenceNumberDetail(line.substring(6, 10)),
      new BankReference(line.substring(10, 31)),
      new Amount(line.charAt(31) + line.substring(32, 47), true),
      new DateString(line.substring(47, 53)),
      transactionCode,
      new MessageOrStructuredMessage(line.substring(61, 115), transactionCode),
      new DateString(line.substring(115, 121)),
      new StatementSequenceNumber(line.substring(121, 124)),
      new GlobalizationCode(line.substring(124, 125))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith("21");
  }
}