import { expect, test } from '../../src/fixtures/test';

test.describe('Products API', () => {
  test('returns products with the fields the shop needs @smoke', async ({ storeApi }) => {
    const { responseCode, products = [] } = await storeApi.products();
    expect(responseCode).toBe(200);
    expect(products.length).toBeGreaterThan(0);
    for (const product of products) {
      expect(product).toMatchObject({ id: expect.any(Number), name: expect.any(String), price: expect.stringMatching(/\d/) });
    }
    expect(new Set(products.map((p) => p.id)).size, 'product ids are unique').toBe(products.length);
  });

  test('refuses an unsupported method', async ({ storeApi }) => {
    expect(await storeApi.postToProducts()).toMatchObject({ responseCode: 405, message: 'This request method is not supported.' });
  });

  test('search returns only products that exist in the catalogue', async ({ storeApi }) => {
    const catalogue = new Set((await storeApi.products()).products?.map((p) => p.id));
    const { responseCode, products = [] } = await storeApi.search('top');
    expect(responseCode).toBe(200);
    expect(products.length).toBeGreaterThan(0);
    expect(products.filter((p) => !catalogue.has(p.id))).toEqual([]);
  });

  test('search without a term is a bad request', async ({ storeApi }) => {
    const body = await storeApi.search();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('search_product parameter is missing');
  });
});
