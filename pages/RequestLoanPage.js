import { expect } from '@playwright/test';

export class RequestLoanPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;

    this.amountInput = page.locator('#amount');
    this.downPaymentInput = page.locator('#downPayment');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.applyButton = page.getByRole('button', { name: 'Apply Now' });
    this.result = page.locator('#requestLoanResult');
    this.loanStatus = page.locator('#loanStatus');
  }

  async open() {
    await this.page.goto('requestloan.htm');
    await expect(this.fromAccountSelect.locator('option').first()).toBeAttached();
  }

  async requestLoan(amount, downPayment, fromAccount) {
    await this.amountInput.fill(String(amount));
    await this.downPaymentInput.fill(String(downPayment));
    await this.fromAccountSelect.selectOption(fromAccount);
    await this.applyButton.click();
    await expect(this.result).toBeVisible();
  }
}
