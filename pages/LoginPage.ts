import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  }

  async login(email: string, password: string) {
    await this.page.fill('#username', email);
    await this.page.fill('#password', password);
    await this.page.click('button[type="submit"]');

    // Ensure login succeeded
 
   await expect(this.page.locator('h1', { hasText: 'Projects' })).toBeVisible();
    
  }
}
