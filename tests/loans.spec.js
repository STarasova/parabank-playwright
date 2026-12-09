import { test, expect } from '../fixtures/fixtures.js';

const loanCases = [
  {
    id: 'LOAN-01',
    description: 'approves a loan with a small down payment',
    amount: 100,
    downPayment: 10,
    status: 'Approved',
    message: 'Congratulations, your loan has been approved.',
  },
  {
    id: 'LOAN-02',
    description: 'denies a loan when the down payment is bigger than the balance',
    amount: 1000,
    downPayment: 10000,
    status: 'Denied',
    message: 'You do not have sufficient funds for the given down payment.',
  },
  {
    id: 'LOAN-03',
    description: 'denies a loan that is too big for the available funds',
    amount: 100000,
    downPayment: 10,
    status: 'Denied',
    message: 'We cannot grant a loan in that amount with your available funds.',
  },
];

for (const testCase of loanCases) {
  test(`${testCase.id}: ${testCase.description}`, async ({
    loggedInCustomer,
    accountsOverviewPage,
    requestLoanPage,
  }) => {
    await accountsOverviewPage.open();
    const [account] = await accountsOverviewPage.getAccountNumbers();

    await requestLoanPage.open();
    await requestLoanPage.requestLoan(testCase.amount, testCase.downPayment, account);

    await expect(requestLoanPage.loanStatus).toHaveText(testCase.status);
    await expect(requestLoanPage.result).toContainText(testCase.message);
  });
}
