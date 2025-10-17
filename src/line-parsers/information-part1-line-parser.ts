import { InformationPart1Line } from "../lines/information-part1-line";
import { SequenceNumber } from "../values/sequence-number";
import { SequenceNumberDetail } from "../values/sequence-number-detail";
import { BankReference } from "../values/bank-reference";
import { TransactionCode } from "../values/transaction-code";
import { MessageOrStructuredMessage } from "../values/message-or-structured-message";
import type { LineParserInterface } from "./line-parser-interface";

export class InformationPart1LineParser implements LineParserInterface {
  parse(line: string): InformationPart1Line {
    const transactionCode = new TransactionCode(line.substring(31, 39));

    return new InformationPart1Line(
      new SequenceNumber(line.substring(2, 6)),
      new SequenceNumberDetail(line.substring(6, 10)),
      new BankReference(line.substring(10, 31)),
      transactionCode,
      new MessageOrStructuredMessage(line.substring(39, 113), transactionCode)
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith("31");
  }
}