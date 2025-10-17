import type { InformationPart2Line } from "../lines/information-part2-line";
import { SequenceNumber } from "../values/sequence-number";
import { SequenceNumberDetail } from "../values/sequence-number-detail";
import { Message } from "../values/message";
import type { LineParserInterface } from "./line-parser-interface";

export class InformationPart2LineParser implements LineParserInterface {
  parse(line: string): InformationPart2Line {
    return new InformationPart2Line(
      new SequenceNumber(line.substring(2, 6)),
      new SequenceNumberDetail(line.substring(6, 10)),
      new Message(line.substring(10, 115))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith("32");
  }
}