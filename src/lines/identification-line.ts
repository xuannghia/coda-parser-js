import type { LineInterface } from './line-interface';
import { LineType } from './line-type';
import type { DateString } from '../values/date';
import type { BankIdentificationNumber } from '../values/bank-identification-number';
import type { ApplicationCode } from '../values/application-code';
import type { FileReference } from '../values/file-reference';
import type { AccountName } from '../values/account-name';
import type { Bic } from '../values/bic';
import type { CompanyIdentificationNumber } from '../values/company-identification-number';
import type { ExternalApplicationCode } from '../values/external-application-code';
import type { TransactionReference } from '../values/transaction-reference';
import type { RelatedReference } from '../values/related-reference';
import type { VersionCode } from '../values/version-code';

export class IdentificationLine implements LineInterface {
  readonly type: LineType.IDENTIFICATION = LineType.IDENTIFICATION;
  readonly creationDate: DateString;
  readonly bankIdentificationNumber: BankIdentificationNumber;
  readonly isDuplicate: boolean;
  readonly applicationCode: ApplicationCode;
  readonly fileReference: FileReference;
  readonly accountName: AccountName;
  readonly accountBic: Bic;
  readonly accountCompanyIdentificationNumber: CompanyIdentificationNumber;
  readonly externalApplicationCode: ExternalApplicationCode;
  readonly transactionReference: TransactionReference;
  readonly relatedReference: RelatedReference;
  readonly versionCode: VersionCode;

  constructor(
    creationDate: DateString,
    bankIdentificationNumber: BankIdentificationNumber,
    isDuplicate: boolean,
    applicationCode: ApplicationCode,
    fileReference: FileReference,
    accountName: AccountName,
    accountBic: Bic,
    accountCompanyIdentificationNumber: CompanyIdentificationNumber,
    externalApplicationCode: ExternalApplicationCode,
    transactionReference: TransactionReference,
    relatedReference: RelatedReference,
    versionCode: VersionCode
  ) {
    this.creationDate = creationDate;
    this.bankIdentificationNumber = bankIdentificationNumber;
    this.isDuplicate = isDuplicate;
    this.applicationCode = applicationCode;
    this.fileReference = fileReference;
    this.accountName = accountName;
    this.accountBic = accountBic;
    this.accountCompanyIdentificationNumber = accountCompanyIdentificationNumber;
    this.externalApplicationCode = externalApplicationCode;
    this.transactionReference = transactionReference;
    this.relatedReference = relatedReference;
    this.versionCode = versionCode;
  }
}