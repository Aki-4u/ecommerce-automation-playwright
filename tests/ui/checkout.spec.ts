import { products, TAX_RATE, toCents } from '../../src/data/products';
import { customer } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

test.describe('Checkout', () => {
  test('places an order with correct totals @smoke', async ({ inventoryPage, cartPage, checkoutPage }) => {
    const subtotal = toCents(products.backpack.price + products.bikeLight.price);
    const tax = toCents(subtotal * TAX_RATE);

    await test.step('add two products', async () => {
      await inventoryPage.addToCart(products.backpack.name);
      await inventoryPage.addToCart(products.bikeLight.name);
      await inventoryPage.openCart();
    });
    await test.step('enter customer details', async () => {
      await cartPage.checkout();
      await checkoutPage.fillCustomer(customer);
    });
    await test.step('check the money', async () => {
      expect(await checkoutPage.totals()).toEqual({ subtotal, tax, total: toCents(subtotal + tax) });
    });
    await test.step('finish the order', async () => {
      await checkoutPage.finish();
      await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
      await expect(inventoryPage.cartBadge).toBeHidden();
    });
  });

  const required = [
    { field: 'firstName', message: 'First Name is required' },
    { field: 'lastName', message: 'Last Name is required' },
    { field: 'postalCode', message: 'Postal Code is required' },
  ] as const;

  for (const { field, message } of required) {
    test(`needs ${field}`, async ({ inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addToCart(products.backpack.name);
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillCustomer({ ...customer, [field]: '' });
      await expect(checkoutPage.error).toContainText(message);
    });
  }
});
