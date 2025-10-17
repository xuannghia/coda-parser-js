import type { TransactionPart2Line } from "../lines/transaction-part2-line";
import { SequenceNumber } from "../values/sequence-number";
import { SequenceNumberDetail } from "../values/sequence-number-detail";
import { Message } from "../values/message";
import { ClientReference } from "../values/client-reference";
import { Bic } from "../values/bic";
import { TransactionCodeType } from "../values/transaction-code-type";
import { IsoReasonReturnCode } from "../values/iso-reason-return-code";
import { CategoryPurpose } from "../values/category-purpose";
import { Purpose } from "../values/purpose";
import type { LineParserInterface } from "./line-parser-interface";

export class TransactionPart2LineParser implements LineParserInterface {
  parse(line: string): TransactionPart2Line {
    return new TransactionPart2Line(
      new SequenceNumber(line.substring(2, 6)),
      new SequenceNumberDetail(line.substring(6, 10)),
      new Message(line.substring(10, 63)),
      new ClientReference(line.substring(63, 98)),
      new Bic(line.substring(98, 109)),
      new TransactionCodeType(line.substring(112, 113)),
      new IsoReasonReturnCode(line.substring(113, 117)),
      new CategoryPurpose(line.substring(117, 121)),
      new Purpose(line.substring(121, 125))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith("22");
  }
}