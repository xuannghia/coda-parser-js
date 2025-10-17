import { Parser } from "./parser";

export function parse(content: string) {
  const lines = content.split('\n');
  const parser = new Parser();
  return parser.parse(lines);
}

export { Parser } from "./parser";
