import { describe, it, expect } from 'vitest';
import { EndSummaryLineParser } from '../../src/line-parsers/end-summary-line-parser';

describe('EndSummaryLineParser', () => {
  it('testSample1', () => {
    const parser = new EndSummaryLineParser();

    const sample = "9               000015000000016837520000000003967220                                                                           1";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.debitAmount.value).toBe(16837.520);
    expect(result.creditAmount.value).toBe(3967.220);
  });
});
