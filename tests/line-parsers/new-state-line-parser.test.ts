import { describe, it, expect } from 'vitest';
import { NewStateLineParser } from '../../src/line-parsers/new-state-line-parser';

describe('NewStateLineParser', () => {
  it('testSample1', () => {
    const parser = new NewStateLineParser();

    const sample = "8225001548226815 EUR0BE                  1000000500012100120515                                                                0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.statementSequenceNumber.value).toBe(225);
    expect(result.account.value).toBe("001548226815 EUR0BE");
    expect(result.balance.value).toBe(-500012.100);
    expect(result.date.value).toBe("2015-05-12");
  });
});
