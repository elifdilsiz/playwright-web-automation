import { test as base } from '@playwright/test';
import { ShopPage } from '../pages/shop.page';
import { LoginPage } from '../pages/login.page';
import { CartPage } from '../pages/cart.page';

export const test = base.extend<{ shop: ShopPage; login: LoginPage; cart: CartPage }>({
  page: async ({ page }, use) => {
    await page.route(/https?:\/\/([^/]+\.)?(doubleclick\.net|googlesyndication\.com)\//, route => route.abort());
    await use(page);
  },
  shop: async ({ page }, use) => { await use(new ShopPage(page)); },
  login: async ({ page }, use) => { await use(new LoginPage(page)); },
  cart: async ({ page }, use) => { await use(new CartPage(page)); },
});
export { expect } from '@playwright/test';
