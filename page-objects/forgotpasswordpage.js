import { expect } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ForgotPasswordPage extends AbstractPage {
  constructor(page) {
    super(page);
    // Selectors
    this.pageHeader = page.locator('h3:has-text("Forgotten Password")');
    this.pageDescription = page.locator(
      'p:has-text("So you forgot your password? Give us your email address and we will email it to you.")'
    );
    this.emailInput = page.getByRole('textbox', { name: 'Email' }); // or page.locator('#user_email')
    this.sendPasswordButton = page.locator('text=Send Password');
  }

  // Actions
  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  async clickSendPassword() {
    await this.sendPasswordButton.click();
  }

  // Assertions
  async assertPageHeader() {
    await expect(this.pageHeader).toHaveText('Forgotten Password');
  }

  async assertPageDescription() {
    await expect(this.pageDescription).toHaveText(
      'So you forgot your password? Give us your email address and we will email it to you.'
    );
  }
}