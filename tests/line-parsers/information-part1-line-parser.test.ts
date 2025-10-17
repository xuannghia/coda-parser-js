import { describe, it, expect } from 'vitest';
import { InformationPart1LineParser } from '../../src/line-parsers/information-part1-line-parser';

describe('InformationPart1LineParser', () => {
  it('testSample1', () => {
    const parser = new InformationPart1LineParser();
    const sample = "31000100010007500005482        004800001001BVBA.BAKKER PIET                                                                  1 0";

    expect(parser.canAcceptString(sample)).toBe(true);
    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(1);
    expect(result.bankReference.value).toBe("0007500005482");
    expect(result.transactionCode.type.value).toBe("0");
    expect(result.transactionCode.family.value).toBe("04");
    expect(result.transactionCode.operation.value).toBe("80");
    expect(result.transactionCode.category.value).toBe("000");
    expect(result.messageOrStructuredMessage.message).toBeNull();
    expect(result.messageOrStructuredMessage.structuredMessage).not.toBeNull();
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessageType).toBe("001");
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessageFull).toBe("BVBA.BAKKER PIET                                                      ");
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessage).toBe("");
  });

  it('testSampleWithAccents', () => {
    const parser = new InformationPart1LineParser();
    const sample = "31000100073403076534383000143  335370000ekeningING Plus BE12 3215 1548 2121 EUR Compte à vue BE25 3215 2158 2315             0 1";

    expect(parser.canAcceptString(sample)).toBe(true);
    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.messageOrStructuredMessage.message!.value).toBe("ekeningING Plus BE12 3215 1548 2121 EUR Compte à vue BE25 3215 2158 2315 ");
  });
});
