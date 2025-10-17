import { describe, it, expect } from 'vitest';
import { InformationPart2LineParser } from '../../src/line-parsers/information-part2-line-parser';

describe('InformationPart2LineParser', () => {
  it('testSample1', () => {
    const parser = new InformationPart2LineParser();

    const sample = "3200010001MAIN STREET 928                    5480 SOME CITY                                                                  0 0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(1);
    expect(result.message.value).toBe("MAIN STREET 928                    5480 SOME CITY ");
  });
});
