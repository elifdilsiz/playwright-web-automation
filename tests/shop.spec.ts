import { test, expect } from '../fixtures/web.fixture';
import { routes } from '../config/routes';
import { shopData } from '../data/shop.data';
import { parsePrice } from '../utils/price';

test('Homepage loads @smoke', async ({ page, shop }) => {
  await shop.openHome();
  await expect(page).toHaveTitle(shopData.homeTitle);
  await expect(shop.productsLink).toBeVisible();
});

test('Invalid login shows error @smoke', async ({ page, login }) => {
  await login.open();

  await login.login(
    shopData.invalidLogin.email,
    shopData.invalidLogin.password
  );

  await expect(login.error).toBeVisible();
  await expect(page).toHaveURL(
    url => url.pathname === routes.login
  );
});

test('Product search returns expected product @smoke', async ({ shop }) => {
  await shop.openProducts();
  await shop.search(shopData.search.keyword);
  await expect(shop.searchHeading).toBeVisible();

  await expect(
    shop.productNames
      .filter({ hasText: shopData.search.expectedProduct })
      .first()
  ).toBeVisible();
});

test('Add two items to cart and validate price calculation', async ({
  page,
  shop,
  cart
}) => {
  await shop.openProducts();

  const name = await shop.openFirstProduct();
  const quantity = shopData.cart.quantity;

  await shop.addToCart(quantity);

  await expect(page).toHaveURL(
    url => url.pathname === routes.cart
  );

  const row = cart.product(name);

  await expect(row).toHaveCount(1);
  await expect(cart.quantity(name)).toHaveText(String(quantity));

  const unit = parsePrice(
    await cart.unitPrice(name).innerText()
  );

  const total = parsePrice(
    await cart.totalPrice(name).innerText()
  );

  expect(unit).toBeGreaterThan(0);
  expect(total).toBe(unit * quantity);
});

test('Remove item from cart', async ({ shop, cart }) => {
  await shop.openProducts();

  const name = await shop.openFirstProduct();

  await shop.addToCart(shopData.cart.singleQuantity);
  await expect(cart.product(name)).toBeVisible();

  await cart.remove(name);

  await expect(cart.rows).toHaveCount(0);
  await expect(cart.emptyMessage).toBeVisible();
});