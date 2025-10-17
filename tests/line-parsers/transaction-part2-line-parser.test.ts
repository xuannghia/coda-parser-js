import { describe, it, expect } from 'vitest';
import { TransactionPart2LineParser } from '../../src/line-parsers/transaction-part2-line-parser';

describe('TransactionPart2LineParser', () => {
  it('testSample1', () => {
    const parser = new TransactionPart2LineParser();

    const sample = "2200010000  ANOTHER MESSAGE                                           54875                       GEBCEEBB                   1 0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(0);
    expect(result.message.value).toBe(" ANOTHER MESSAGE ");
    expect(result.clientReference.value).toBe("54875");
    expect(result.otherAccountBic.value).toBe("GEBCEEBB");
    expect(result.categoryPurpose.value).toBe("");
    expect(result.purpose.value).toBe("");
  });
});
