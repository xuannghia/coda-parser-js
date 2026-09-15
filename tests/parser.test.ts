import { describe, it, expect } from 'vitest';
import { Parser } from '../src/parser';
import * as fs from 'fs';
import * as path from 'path';

function getSample(sampleFile: string): string[] {
  const filePath = path.join(__dirname, 'samples', sampleFile);
  const content = fs.readFileSync(filePath, 'utf8');
  return content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
}

describe('Parser', () => {
  it('testSample5SimpleFormat', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample5.cod'));

    expect(result).toHaveLength(1);
    const statement = result[0];

    expect(statement.date).toBeDefined();
    expect(statement.account).toBeDefined();

    expect(statement.transactions).toHaveLength(3);
    const transactions = statement.transactions;
    const transaction1 = transactions[0];
    const transaction2 = transactions[1];
    const transaction3 = transactions[2];

    expect(transaction1.account).toBeDefined();
    expect(transaction1.transactionDate).toBeDefined();
    expect(transaction1.valutaDate).toBeDefined();
    expect(transaction1.message).toBeDefined();
    expect(transaction1.transactionSequence).toBe(1);
    expect(transaction1.statementSequence).toBe(214);

    expect(transaction2.account).toBeDefined();
    expect(transaction2.transactionDate).toBeDefined();
    expect(transaction2.valutaDate).toBeDefined();
    expect(transaction2.structuredMessage).toBeDefined();
    expect(transaction2.transactionSequence).toBe(2);
    expect(transaction2.statementSequence).toBe(214);

    expect(transaction3.account).toBeDefined();
    expect(transaction3.transactionDate).toBeDefined();
    expect(transaction3.valutaDate).toBeDefined();
    expect(transaction3.message).toBeDefined();
    expect(transaction3.transactionSequence).toBe(9);
    expect(transaction3.statementSequence).toBe(214);
  });

  it('testMessageOnMultipleLinesTransactionBlock', () => {
    const parser = new Parser();
    const result = parser.parse(getSample('sample3.cod'));

    expect(result[0].transactions[0].message).toBe('Message goes here and continues here or here');
  });

  it('testMessageOnMultipleLinesInformationBlock', () => {
    const parser = new Parser();
    const result = parser.parse(getSample('sample4.cod'));

    expect(result[0].transactions[0].message).toBe('Europese overschrijving (zie bijlage)  + 17.233,54Van: COMPANY BLABLABLAH BVBA - BE64NOT PR');
  });

  it('testNoAccount', () => {
    const parser = new Parser();
    const result = parser.parse(getSample('sample2.cod'));

    expect(result[0].transactions[0].account.name).toBe('');
    expect(result[0].transactions[0].message).toBe('Zichtrekening nr  21354598  - 2,11Justification in annex 00001680');
  });

  it('testHas4EntriesWithStructuredMessage', () => {
    const parser = new Parser();
    const result = parser.parse(getSample('sample1.cod'));

    expect(result).toHaveLength(1);
    expect(result[0].initialBalance).toBe(17752.12);
    expect(result[0].newBalance).toBe(17832.12);
    expect(result[0].date).toBe('2017-10-11');
    expect(result[0].informationalMessage).toBe('');

    expect(result[0].transactions).toHaveLength(4);
    expect(result[0].transactions[0].message).toBe('GROTE WEG            32            3215    HASSELT');
    expect(result[0].transactions[0].structuredMessage).toBe('000003505158');
    expect(result[0].transactions[0].amount).toBe(5);
    expect(result[0].transactions[0].account.name).toBe('KLANT1 MET NAAM1');
    expect(result[0].transactions[0].bankReference).toBe('JRFC00120DSCCOCACAERT');
    expect(result[0].transactions[0].account.number).toBe('BE22313215646432');
  });

  it('testSample6', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample6.cod'));

    expect(result).toHaveLength(1);
    const statement = result[0];

    expect(statement.account).toBeDefined();
    expect(statement.transactions).toHaveLength(3);
    expect(statement.date).toBe('2015-01-18');
    expect(statement.initialBalance).toBe(4004.1);
    expect(statement.newBalance).toBe(-500012.1);
    expect(statement.informationalMessage).toBe('THIS IS A PUBLIC MESSAGE');

    expect(statement.account.name).toBe('CODELICIOUS');
    expect(statement.account.bic).toBe('GEBABEBB');
    expect(statement.account.companyIdentificationNumber).toBe('09029308273');
    expect(statement.account.number).toBe('001548226815');
    expect(statement.account.currencyCode).toBe('EUR');
    expect(statement.account.countryCode).toBe('BE');
    expect(statement.account.description).toBe('PROFESSIONAL ACCOUNT');

    const transaction1 = statement.transactions[0];
    const transaction2 = statement.transactions[1];
    const transaction3 = statement.transactions[2];

    expect(transaction1.account).toBeDefined();
    expect(transaction1.transactionDate).toBe('2014-12-25');
    expect(transaction1.valutaDate).toBe('2014-12-25');
    expect(transaction1.amount).toBe(-767.823);
    expect(transaction1.message).toBe('112/4554/46812   813  ANOTHER MESSAGE  MESSAGE');
    expect(transaction1.structuredMessage).toBe('');

    expect(transaction1.account.name).toBe('BVBA.BAKKER PIET');
    expect(transaction1.account.bic).toBe('GEBCEEBB');
    expect(transaction1.account.number).toBe('BE54805480215856');
    expect(transaction1.account.currencyCode).toBe('EUR');
    expect(transaction1.transactionSequence).toBe(1);
    expect(transaction1.statementSequence).toBe(214);

    expect(transaction2.message).toBe('54875');
    expect(transaction2.structuredMessage).toBe('112455446812');
    expect(transaction2.transactionSequence).toBe(2);
    expect(transaction2.statementSequence).toBe(214);

    expect(transaction3.account.name).toBe('');
    expect(transaction3.account.bic).toBe('GEBCEEBB');
    expect(transaction3.transactionSequence).toBe(9);
    expect(transaction3.statementSequence).toBe(214);
  });

  it('testGroupedTransactions', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample7.cod'));

    expect(result).toHaveLength(1);

    expect(result[0].initialBalance).toBe(17752.12);
    expect(result[0].newBalance).toBe(17832.12);
    expect(result[0].date).toBe('2017-10-11');
    expect(result[0].informationalMessage).toBe('');

    expect(result[0].transactions).toHaveLength(3);
    expect(result[0].transactions[0].message).toBe('VOETGANGERSTRAAT 26                1215        ANTWERPEN');
    expect(result[0].transactions[0].structuredMessage).toBe('000003515846');
    expect(result[0].transactions[0].amount).toBe(-25);
    expect(result[0].transactions[0].account.name).toBe('KLANT2 NAAM2');
    expect(result[0].transactions[0].account.number).toBe('BE25646548413215');
    expect(result[0].transactions[0].transactionSequence).toBe(1);
    expect(result[0].transactions[0].transactionSequenceDetail).toBe(2);

    expect(result[0].transactions[1].transactionSequence).toBe(1);
    expect(result[0].transactions[1].transactionSequenceDetail).toBe(3);

    expect(result[0].transactions[2].transactionSequence).toBe(1);
    expect(result[0].transactions[2].transactionSequenceDetail).toBe(4);
  });

  it('testOnlyGroupedTransactions', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample8.cod'));

    expect(result).toHaveLength(1);
    expect(result[0].transactions).toHaveLength(2);
  });

  it('testClientReference', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample9.cod'));

    expect(result).toHaveLength(1);
    expect(result[0].transactions).toHaveLength(1);
    expect(result[0].transactions[0].clientReference).toBe('243690000141');
  });

  it('testTotaledTransactionsWithDetails', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample10.cod'));

    expect(result).toHaveLength(1);

    expect(result[0].initialBalance).toBe(100);
    expect(result[0].newBalance).toBe(1100);
    expect(result[0].date).toBe('2024-06-06');
    expect(result[0].informationalMessage).toBe('');

    expect(result[0].transactions).toHaveLength(2);
    expect(result[0].transactions[0].amount).toBe(250);
    expect(result[0].transactions[0].account.name).toBe('KLANT1 MET NAAM1');
    expect(result[0].transactions[0].account.number).toBe('BE22313215646432');

    expect(result[0].transactions[1].amount).toBe(750);
    expect(result[0].transactions[1].account.name).toBe('KLANT2 MET NAAM2');
    expect(result[0].transactions[1].account.number).toBe('BE25646548413215');
  });

  it('testTotaledTransactionsNoDetails', () => {
    const parser = new Parser();

    const result = parser.parse(getSample('sample11.cod'));

    expect(result).toHaveLength(1);

    expect(result[0].initialBalance).toBe(100);
    expect(result[0].newBalance).toBe(1100);
    expect(result[0].date).toBe('2024-06-06');
    expect(result[0].informationalMessage).toBe('');

    expect(result[0].transactions).toHaveLength(1);
    expect(result[0].transactions[0].amount).toBe(1000);
  });
});