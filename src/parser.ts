import { LineParser } from './line-parser';
import { StatementParser } from './statement-parsers/statement-parser';
import { LineType } from './lines/line-type';
import type { LineInterface } from './lines/line-interface';
import type { Statement } from './statements/statement';

export class Parser {
  private readonly linesParser: LineParser;

  constructor() {
    this.linesParser = new LineParser();
  }

  parse(codaLines: string[]): Statement[] {
    const lines = this.linesParser.parse(codaLines);
    return this.convertToStatements(lines);
  }

  private convertToStatements(lines: LineInterface[]): Statement[] {
    const linesGroupedPerStatement = this.groupTransactionsPerStatement(lines);

    const statements: Statement[] = [];
    const parser = new StatementParser();
    for (const linesForStatement of linesGroupedPerStatement) {
      const statement = parser.parse(linesForStatement);
      statements.push(statement);
    }

    return statements;
  }

  groupTransactionsPerStatement(lines: LineInterface[]): LineInterface[][] {
    const statements: LineInterface[][] = [];
    let idx = -1;

    for (const line of lines) {
      if (statements.length === 0 || line.type === LineType.IDENTIFICATION) {
        idx += 1;
        statements.push([]);
      }

      statements[idx].push(line);
    }

    return statements;
  }
}