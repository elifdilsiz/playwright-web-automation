import { expect, type Page } from '@playwright/test';
import { routes } from '../config/routes';

export class ShopPage {
  constructor(private readonly page: Page) {}

  async openHome() {
    await this.page.goto(routes.home);
  }

  get productsLink() {
    return this.page.locator('a[href="/products"]');
  }

  async openProducts() {
    await this.page.goto(routes.products);
  }

  async search(product: string) {
    await this.page.locator('#search_product').fill(product);
    await this.page.locator('#submit_search').click();
  }

  get searchHeading() {
    return this.page.getByRole('heading', {
      name: 'Searched Products'
    });
  }

  get productNames() {
    return this.page.locator('.features_items .productinfo p');
  }

  async openFirstProduct(): Promise<string> {
    const item = this.page
      .locator('.features_items .product-image-wrapper')
      .first();

    const name = (
      await item.locator('.productinfo p').innerText()
    ).trim();

    await item.getByRole('link', {
      name: 'View Product'
    }).click();

    return name;
  }

  async addToCart(quantity: number) {
    await this.page.waitForLoadState('load');

    const detail = this.page.locator('.product-information');
    const quantityInput = detail.locator('#quantity');

    await quantityInput.fill(String(quantity));
    await expect(quantityInput).toHaveValue(String(quantity));

    const addButton = detail.locator('button.cart');

    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();
    await addButton.click();

    const modal = this.page.locator('#cartModal');

    await expect(modal).toBeVisible();

    await this.page.goto(routes.cart);

    await expect(this.page).toHaveURL(
      url => url.pathname === routes.cart
    );
  }
}