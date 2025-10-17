import type { TransactionPart3Line } from "../lines/transaction-part3-line";
import { SequenceNumber } from "../values/sequence-number";
import { SequenceNumberDetail } from "../values/sequence-number-detail";
import { AccountFull } from "../values/account-full";
import { AccountName } from "../values/account-name";
import { Message } from "../values/message";
import type { LineParserInterface } from "./line-parser-interface";

export class TransactionPart3LineParser implements LineParserInterface {
  parse(line: string): TransactionPart3Line {
    return new TransactionPart3Line(
      new SequenceNumber(line.substring(2, 6)),
      new SequenceNumberDetail(line.substring(6, 10)),
      new AccountFull(line.substring(10, 47)),
      new AccountName(line.substring(47, 82)),
      new Message(line.substring(82, 125))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith("23");
  }
}