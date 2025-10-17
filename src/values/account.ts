import { validateStringLength } from '../helpers';
import { AccountName } from './account-name';
import { AccountDescription } from './account-description';
import { AccountNumberType } from './account-number-type';
import { AccountNumber } from './account-number';
import { Currency } from './currency';
import { Country } from './country';

export class Account {
  readonly name: AccountName;
  readonly description: AccountDescription;
  readonly numberType: AccountNumberType;
  readonly number: AccountNumber;
  readonly currency: Currency;
  readonly country: Country;

  constructor(accountNumberTypeString: string, accountInfo: string, accountNameInfo: string) {
    validateStringLength(accountInfo, 37, 'Account');
    validateStringLength(accountNameInfo, 61, 'AccountNameInfo');

    const accountInfoArray = this.addAccountInfo(accountInfo, accountNumberTypeString);
    const accountIsIban = accountInfoArray[0] as boolean;
    const accountNumber = accountInfoArray[1] as string;
    const accountCurrency = accountInfoArray[2] as string;
    const accountCountry = accountInfoArray[3] as string;

    this.numberType = new AccountNumberType(accountNumberTypeString);
    this.name = new AccountName(accountNameInfo.substring(0, 26));
    this.description = new AccountDescription(accountNameInfo.substring(26, 61));
    this.number = new AccountNumber(accountNumber, accountIsIban);
    this.currency = new Currency(accountCurrency);
    this.country = new Country(accountCountry);
  }

  private addAccountInfo(accountInfo: string, accountType: string): [boolean, string, string, string] {
    let accountIsIban = false;
    let accountNumber = '';
    let accountCurrency = '';
    let accountCountry = '';

    switch (accountType) {
      case '0':
        accountNumber = accountInfo.substring(0, 12);
        accountCurrency = accountInfo.substring(13, 16);
        accountCountry = accountInfo.substring(17, 19);
        break;
      case '1':
        accountNumber = accountInfo.substring(0, 34);
        accountCurrency = accountInfo.substring(34, 37);
        break;
      case '2':
        accountIsIban = true;
        accountNumber = accountInfo.substring(0, 31);
        accountCurrency = accountInfo.substring(34, 37);
        accountCountry = 'BE';
        break;
      case '3':
        accountIsIban = true;
        accountNumber = accountInfo.substring(0, 34);
        accountCurrency = accountInfo.substring(34, 37);
        break;
    }

    return [accountIsIban, accountNumber, accountCurrency, accountCountry];
  }
}