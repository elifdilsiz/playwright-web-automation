import { type Page } from '@playwright/test';
import { shopData } from '../data/shop.data';

export class CartPage {
  constructor(private readonly page: Page) {}

  get rows() {
    return this.page.locator('#cart_info_table tbody tr');
  }

  product(name: string) {
    return this.rows.filter({ has: this.page.getByRole('link', { name, exact: true }) });
  }

  quantity(name: string) { return this.product(name).locator('.cart_quantity'); }
  unitPrice(name: string) { return this.product(name).locator('.cart_price'); }
  totalPrice(name: string) { return this.product(name).locator('.cart_total_price'); }

  async remove(name: string) {
    await this.product(name).locator('.cart_quantity_delete').click();
  }

  get emptyMessage() {
    return this.page.getByText(shopData.cart.emptyMessage, { exact: true });
  }
}
