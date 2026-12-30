import { expect, test } from '../../src/fixtures/test';

test.describe('Product sorting', () => {
  test('by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.prices();
    expect(prices).toHaveLength(6);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('by price, high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.prices();
    expect(prices).toHaveLength(6);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('by name, Z to A', async ({ inventoryPage }) => {
    const before = await inventoryPage.names();
    await inventoryPage.sortBy('za');
    const after = await inventoryPage.names();
    expect(after).toHaveLength(6);
    expect(after).toEqual([...before].sort().reverse());
  });
});
