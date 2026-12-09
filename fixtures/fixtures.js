import { test as base, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { createCustomer } from '../utils/testData.js';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage.js';
import { OpenAccountPage } from '../pages/OpenAccountPage.js';
import { AccountDetailsPage } from '../pages/AccountDetailsPage.js';
import { TransferFundsPage } from '../pages/TransferFundsPage.js';
import { BillPaymentPage } from '../pages/BillPaymentPage.js';
import { ParaBankApi } from '../api/ParaBankAPI.js';
import { RequestLoanPage } from '../pages/RequestLoanPage.js';

export const test = base.extend({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registeredCustomer: async ({ page, registerPage }, use) => {
    const customer = createCustomer();

    await registerPage.open();
    await registerPage.register(customer);
    await page.getByRole('link', { name: 'Log Out' }).click();

    await use(customer);
  },

  loggedInCustomer: async ({ registerPage }, use) => {
    const customer = createCustomer();

    await registerPage.open();
    await registerPage.register(customer);

    await use(customer);
  },

  accountsOverviewPage: async ({ page }, use) => {
    await use(new AccountsOverviewPage(page));
  },

  openAccountPage: async ({ page }, use) => {
    await use(new OpenAccountPage(page));
  },

  accountDetailsPage: async ({ page }, use) => {
    await use(new AccountDetailsPage(page));
  },

  customerWithTwoAccounts: async (
    { loggedInCustomer, openAccountPage, accountsOverviewPage },
    use,
  ) => {
    await accountsOverviewPage.open();
    const [firstAccount] = await accountsOverviewPage.getAccountNumbers();

    await openAccountPage.open();
    await openAccountPage.openNewAccount('SAVINGS');
    const secondAccount = await openAccountPage.getNewAccountNumber();

    await use({ customer: loggedInCustomer, firstAccount, secondAccount });
  },

  transferFundsPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },

  billPaymentPage: async ({ page }, use) => {
    await use(new BillPaymentPage(page));
  },

  api: async ({ request }, use) => {
    await use(new ParaBankApi(request));
  },

  requestLoanPage: async ({ page }, use) => {
    await use(new RequestLoanPage(page));
  },
});

export { expect };
