import { describe, it, expect } from 'vitest';
import { MessageLineParser } from '../../src/line-parsers/message-line-parser';

describe('MessageLineParser', () => {
  it('testSample1', () => {
    const parser = new MessageLineParser();

    const sample = "4 00010005                      THIS IS A PUBLIC MESSAGE                                                                       0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(5);
    expect(result.content.value).toBe("THIS IS A PUBLIC MESSAGE ");
  });

  it('testSample2', () => {
    const parser = new MessageLineParser();

    const sample = "4 00020000                                              ACCOUNT INFORMATION                                                    1";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(2);
    expect(result.sequenceNumberDetail.value).toBe(0);
    expect(result.content.value).toBe(" ACCOUNT INFORMATION ");
  });
});
