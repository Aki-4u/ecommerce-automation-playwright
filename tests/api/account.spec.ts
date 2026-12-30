import { expect, test } from '../../src/fixtures/test';

test.describe('Account API', () => {
  test('new account can sign in and be read back @smoke', async ({ storeApi, account }) => {
    expect(await storeApi.verifyLogin({ email: account.email, password: account.password })).toMatchObject({ responseCode: 200, message: 'User exists!' });
    const { user } = await storeApi.userByEmail(account.email);
    expect(user).toMatchObject({ name: account.name, email: account.email });
  });

  test('changes are saved', async ({ storeApi, account }) => {
    expect((await storeApi.updateAccount({ ...account, city: 'Jaipur' })).responseCode).toBe(200);
    expect((await storeApi.userByEmail(account.email)).user?.city).toBe('Jaipur');
  });

  test('deleted account can no longer sign in', async ({ storeApi, account }) => {
    expect((await storeApi.deleteAccount(account.email, account.password)).responseCode).toBe(200);
    expect(await storeApi.verifyLogin({ email: account.email, password: account.password })).toMatchObject({ responseCode: 404, message: 'User not found!' });
  });

  test('login without an email is a bad request', async ({ storeApi }) => {
    expect((await storeApi.verifyLogin({ password: 'anything' })).responseCode).toBe(400);
  });
});
