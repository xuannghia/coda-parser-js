import { IdentificationLineParser } from "./line-parsers/identification-line-parser";
import { InitialStateLineParser } from "./line-parsers/initial-state-line-parser";
import { TransactionPart1LineParser } from "./line-parsers/transaction-part1-line-parser";
import { TransactionPart2LineParser } from "./line-parsers/transaction-part2-line-parser";
import { TransactionPart3LineParser } from "./line-parsers/transaction-part3-line-parser";
import { InformationPart1LineParser } from "./line-parsers/information-part1-line-parser";
import { InformationPart2LineParser } from "./line-parsers/information-part2-line-parser";
import { InformationPart3LineParser } from "./line-parsers/information-part3-line-parser";
import { MessageLineParser } from "./line-parsers/message-line-parser";
import { NewStateLineParser } from "./line-parsers/new-state-line-parser";
import { EndSummaryLineParser } from "./line-parsers/end-summary-line-parser";
import type { LineParserInterface } from "./line-parsers/line-parser-interface";
import type { LineInterface } from "./lines/line-interface";

export class LineParser {
  private readonly lineParsers: LineParserInterface[];

  constructor() {
    this.lineParsers = [
        new IdentificationLineParser(),
        new InitialStateLineParser(),
        new TransactionPart1LineParser(),
        new TransactionPart2LineParser(),
        new TransactionPart3LineParser(),
        new InformationPart1LineParser(),
        new InformationPart2LineParser(),
        new InformationPart3LineParser(),
        new MessageLineParser(),
        new NewStateLineParser(),
        new EndSummaryLineParser()
      ];
  }


  parse(codaLines: string[]): LineInterface[] {
    const list: LineInterface[] = [];

    for (const line of codaLines) {
      if (line) {
        let lineObject: LineInterface | null = null;

        for (const parser of this.lineParsers) {
          if (parser.canAcceptString(line)) {
            lineObject = parser.parse(line);
            break;
          }
        }

        if (!lineObject) {
          throw new Error("Could not parse line: " + line);
        }

        list.push(lineObject);
      }
    }

    if (list.length === 0) {
      throw new Error("No data given");
    }

    return list;
  }
}