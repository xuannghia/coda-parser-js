import { IdentificationLine } from "../lines/identification-line";
import { AccountName } from "../values/account-name";
import { ApplicationCode } from "../values/application-code";
import { BankIdentificationNumber } from "../values/bank-identification-number";
import { Bic } from "../values/bic";
import { CompanyIdentificationNumber } from "../values/company-identification-number";
import { DateString } from "../values/date";
import { ExternalApplicationCode } from "../values/external-application-code";
import { FileReference } from "../values/file-reference";
import { RelatedReference } from "../values/related-reference";
import { TransactionReference } from "../values/transaction-reference";
import { VersionCode } from "../values/version-code";
import type { LineParserInterface } from "./line-parser-interface";

export class IdentificationLineParser implements LineParserInterface {
  parse(line: string): IdentificationLine {
    return new IdentificationLine(
      new DateString(line.substring(5, 11)), // Adjusted to match the date format
      new BankIdentificationNumber(line.substring(11, 14)),
      line.charAt(16) == 'D',
      new ApplicationCode(line.substring(14, 16)),
      new FileReference(line.substring(24, 34)),
      new AccountName(line.substring(34, 60)),
      new Bic(line.substring(60, 71)),
      new CompanyIdentificationNumber(line.substring(71, 82)),
      new ExternalApplicationCode(line.substring(83, 88)),
      new TransactionReference(line.substring(88, 104)),
      new RelatedReference(line.substring(104, 120)),
      new VersionCode(line.substring(127, 128))
);
  }

  canAcceptString(line: string): boolean {
    return line.length === 128 && line.startsWith('0');
  }
}