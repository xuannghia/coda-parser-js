import { NewStateLine } from "../lines/new-state-line";
import { StatementSequenceNumber } from "../values/statement-sequence-number";
import { AccountFull } from "../values/account-full";
import { Amount } from "../values/amount";
import { DateString } from "../values/date";
import type { LineParserInterface } from "./line-parser-interface";

export class NewStateLineParser implements LineParserInterface {
  parse(line: string): NewStateLine {
    return new NewStateLine(
      new StatementSequenceNumber(line.substring(1, 4)),
      new AccountFull(line.substring(4, 41)), // don't further parse info as it is already present in coda1-line
      new Amount(line.substring(41, 57), true),
      new DateString(line.substring(57, 63))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.charAt(0) === '8';
  }
}