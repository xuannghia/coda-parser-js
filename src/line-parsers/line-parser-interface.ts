import type { LineInterface } from "../lines/line-interface";

export interface LineParserInterface {
  parse(line: string): LineInterface;
  canAcceptString(line: string): boolean;
}
