import { describe, it, expect } from 'vitest';
import { InformationPart3LineParser } from '../../src/line-parsers/information-part3-line-parser';

describe('InformationPart3LineParser', () => {
  it('testSample1', () => {
    const parser = new InformationPart3LineParser();

    const sample = "3300010001SOME INFORMATION ABOUT THIS TRANSACTION                                                                            0 0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(1);
    expect(result.message.value).toBe("SOME INFORMATION ABOUT THIS TRANSACTION ");
  });
});
