import { describe, it, expect } from 'vitest';
import { InitialStateLineParser } from '../../src/line-parsers/initial-state-line-parser';

describe('InitialStateLineParser', () => {
  it('testSample1', () => {
    const parser = new InitialStateLineParser();

    const sample = "10155001548226815 EUR0BE                  0000000004004100241214CODELICIOUS               PROFESSIONAL ACCOUNT               255";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.account.numberType.value).toBe("0");
    expect(result.statementSequenceNumber.value).toBe(155);
    expect(result.account.number.value).toBe("001548226815");
    expect(result.account.currency.currencyCode).toBe("EUR");
    expect(result.account.country.countryCode).toBe("BE");
    expect(result.account.number.isIbanNumber).toBe(false);
    expect(result.balance.value).toBe(4004.100);
    expect(result.date.value).toBe("2014-12-24");
    expect(result.account.name.value).toBe("CODELICIOUS");
    expect(result.account.description.value).toBe("PROFESSIONAL ACCOUNT");
    expect(result.paperStatementSequenceNumber.value).toBe(255);
  });

  it('testAccountIsIbanIsSetCorrectly', () => {
    const parser = new InitialStateLineParser();

    const sample = "13155001548226815 EUR0BE                  0000000004004100241214CODELICIOUS               PROFESSIONAL ACCOUNT               255";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.account.number.isIbanNumber).toBe(true);
  });
});
