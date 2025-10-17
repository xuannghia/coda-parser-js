import type { MessageLine } from "../lines/message-line";
import { SequenceNumber } from "../values/sequence-number";
import { SequenceNumberDetail } from "../values/sequence-number-detail";
import { Message } from "../values/message";
import type { LineParserInterface } from "./line-parser-interface";

export class MessageLineParser implements LineParserInterface {
  parse(line: string): MessageLine {
    return new MessageLine(
      new SequenceNumber(line.substring(2, 6)),
      new SequenceNumberDetail(line.substring(6, 10)),
      new Message(line.substring(32, 112))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.charAt(0) === '4';
  }
}