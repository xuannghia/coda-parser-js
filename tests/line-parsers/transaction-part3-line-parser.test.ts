import { describe, it, expect } from 'vitest';
import { TransactionPart3LineParser } from '../../src/line-parsers/transaction-part3-line-parser';

describe('TransactionPart3LineParser', () => {
  it('testSample1', () => {
    const parser = new TransactionPart3LineParser();

    const sample = "2300010000BE54805480215856                  EURBVBA.BAKKER PIET                         MESSAGE                              0 1";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(0);
    expect(result.otherAccountNumberAndCurrency.value).toBe("BE54805480215856                  EUR");
    expect(result.otherAccountName.value).toBe("BVBA.BAKKER PIET");
    expect(result.message.value).toBe(" MESSAGE ");
  });
});
