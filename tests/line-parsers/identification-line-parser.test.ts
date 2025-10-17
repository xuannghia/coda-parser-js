import { describe, it, expect } from 'vitest';
import { IdentificationLineParser } from '../../src/line-parsers/identification-line-parser';

describe('IdentificationLineParser', () => {
  it('testSample1', () => {
    const parser = new IdentificationLineParser();

    const sample = "0000018011520105        0938409934CODELICIOUS               GEBABEBB   09029308273 00001          984309          834080       2";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.creationDate.value).toBe("2015-01-18");
    expect(result.bankIdentificationNumber.value).toBe("201");
    expect(result.applicationCode.value).toBe("05");
    expect(result.isDuplicate).toBe(false);
    expect(result.fileReference.value).toBe("0938409934");
    expect(result.accountName.value).toBe("CODELICIOUS");
    expect(result.accountBic.value).toBe("GEBABEBB");
    expect(result.accountCompanyIdentificationNumber.value).toBe("09029308273");
    expect(result.externalApplicationCode.value).toBe("00001");
    expect(result.transactionReference.value).toBe("984309");
    expect(result.relatedReference.value).toBe("834080");
    expect(result.versionCode.value).toBe("2");
  });
});
