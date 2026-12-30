import { products } from '../../src/data/products';
import { expect, test } from '../../src/fixtures/test';

test.describe('Cart', () => {
  test('badge follows items as they are added and removed', async ({ inventoryPage }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.bikeLight.name);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.removeFromCart(products.backpack.name);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('shows exactly the chosen items and lets you remove one', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.onesie.name);
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([products.backpack.name, products.onesie.name]);
    await cartPage.remove(products.backpack.name);
    await expect(cartPage.itemNames).toHaveText([products.onesie.name]);
  });

  test('keeps its items after a page refresh', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await page.reload();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
