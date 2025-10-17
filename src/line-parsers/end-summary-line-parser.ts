import { EndSummaryLine } from "../lines/end-summary-line";
import { Amount } from "../values/amount";
import type { LineParserInterface } from "./line-parser-interface";

export class EndSummaryLineParser implements LineParserInterface {
  parse(line: string): EndSummaryLine {
    return new EndSummaryLine(
      new Amount(line.substring(22, 37)), // taken from the account (=debit amount)
      new Amount(line.substring(37, 52))  // added to the account (=credit amount)
    );
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith("9");
  }
}