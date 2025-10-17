import { describe, it, expect } from 'vitest';
import { TransactionPart1LineParser } from '../../src/line-parsers/transaction-part1-line-parser';

describe('TransactionPart1LineParser', () => {
  it('testSample1', () => {
    const parser = new TransactionPart1LineParser();

    const sample = "21000100000001200002835        0000000001767820251214001120000112/4554/46812   813                                 25121421401 0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(0);
    expect(result.bankReference.value).toBe("0001200002835");
    expect(result.amount.value).toBe(1767.820);
    expect(result.valutaDate.value).toBe("2014-12-25");
    expect(result.transactionCode.type.value).toBe("0");
    expect(result.transactionCode.family.value).toBe("01");
    expect(result.transactionCode.operation.value).toBe("12");
    expect(result.transactionCode.category.value).toBe("000");
    expect(result.messageOrStructuredMessage.message!.value).toBe("112/4554/46812   813 ");
    expect(result.messageOrStructuredMessage.structuredMessage).toBeNull();
    expect(result.transactionDate.value).toBe("2014-12-25");
    expect(result.statementSequenceNumber.value).toBe(214);
    expect(result.globalizationCode.value).toBe(0);
  });

  it('testSampleWithStructuredMessage', () => {
    const parser = new TransactionPart1LineParser();

    const sample = "21000100000001200002835        0000000002767820251214001120001101112455446812  813                                 25121421401 0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(1);
    expect(result.sequenceNumberDetail.value).toBe(0);
    expect(result.bankReference.value).toBe("0001200002835");
    expect(result.amount.value).toBe(2767.820);
    expect(result.valutaDate.value).toBe("2014-12-25");
    expect(result.transactionCode.type.value).toBe("0");
    expect(result.transactionCode.family.value).toBe("01");
    expect(result.transactionCode.operation.value).toBe("12");
    expect(result.transactionCode.category.value).toBe("000");
    expect(result.messageOrStructuredMessage.message).toBeNull();
    expect(result.messageOrStructuredMessage.structuredMessage).not.toBeNull();
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessageType).toBe("101");
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessageFull).toBe("112455446812  813                                 ");
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessage).toBe("112455446812");
    expect(result.transactionDate.value).toBe("2014-12-25");
    expect(result.statementSequenceNumber.value).toBe(214);
    expect(result.globalizationCode.value).toBe(0);
  });

  it('testSepaDirectDebit', () => {
    const parser = new TransactionPart1LineParser();

    const sample = "2100280000VAAS00026BSDDXXXXXXXX1000000000050000050815005030001127050815112BEA123XXXXXXXXXXX                  M123  25121421401 0";

    expect(parser.canAcceptString(sample)).toBe(true);

    const result = parser.parse(sample);

    expect(result.sequenceNumber.value).toBe(28);
    expect(result.sequenceNumberDetail.value).toBe(0);
    expect(result.bankReference.value).toBe("VAAS00026BSDDXXXXXXXX");
    expect(result.amount.value).toBe(-50);
    expect(result.valutaDate.value).toBe("2015-08-05");
    expect(result.transactionCode.type.value).toBe("0");
    expect(result.transactionCode.family.value).toBe("05");
    expect(result.transactionCode.operation.value).toBe("03");
    expect(result.transactionCode.category.value).toBe("000");
    expect(result.messageOrStructuredMessage.message).toBeNull();
    expect(result.messageOrStructuredMessage.structuredMessage).not.toBeNull();
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessageType).toBe("127");
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessageFull).toBe("050815112BEA123XXXXXXXXXXX                  M123  ");
    expect(result.messageOrStructuredMessage.structuredMessage!.structuredMessage).toBe("");
    expect(result.transactionDate.value).toBe("2014-12-25");
    expect(result.statementSequenceNumber.value).toBe(214);
    expect(result.globalizationCode.value).toBe(0);

    const sepaDirectDebit = result.messageOrStructuredMessage.structuredMessage!.sepaDirectDebit;
    expect(sepaDirectDebit).not.toBeNull();
    expect(sepaDirectDebit!.settlementDate.value).toBe("2015-08-05");
    expect(sepaDirectDebit!.type).toBe(1);
    expect(sepaDirectDebit!.scheme).toBe(1);
    expect(sepaDirectDebit!.paidReason).toBe(2);
    expect(sepaDirectDebit!.creditorIdentificationCode).toBe("BEA123XXXXXXXXXXX");
    expect(sepaDirectDebit!.mandateReference).toBe("M123");
  });
});
