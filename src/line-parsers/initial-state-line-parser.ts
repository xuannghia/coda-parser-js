import { InitialStateLine } from "../lines/initial-state-line";
import { PaperStatementSequenceNumber } from "../values/paper-statement-sequence-number";
import { StatementSequenceNumber } from "../values/statement-sequence-number";
import { Account } from "../values/account";
import { Amount } from "../values/amount";
import { DateString } from "../values/date";
import type { LineParserInterface } from "./line-parser-interface";

export class InitialStateLineParser implements LineParserInterface {
  parse(line: string): InitialStateLine {
    return new InitialStateLine(
      new PaperStatementSequenceNumber(line.substring(125, 128)),
      new StatementSequenceNumber(line.substring(2, 5)),
      new Account(line.substring(1, 2), line.substring(5, 42), line.substring(64, 125)),
      new Amount(line.substring(42, 58), true),
      new DateString(line.substring(58, 64))
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.charAt(0) === '1';
  }
}