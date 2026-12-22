import { type Page } from '@playwright/test';
import { routes } from '../config/routes';
import { shopData } from '../data/shop.data';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(routes.login);
  }

  async login(email: string, password: string) {
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.page.locator('[data-qa="login-button"]').click();
  }

  get error() {
    return this.page.getByText(shopData.invalidLogin.error, { exact: true });
  }
}
