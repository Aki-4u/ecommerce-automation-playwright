import { test as base, expect } from '@playwright/test';
import { StoreApi, type Account } from '../api/StoreApi';
import { newAccount } from '../data/account';
import { password, users } from '../data/users';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

interface Fixtures {
  loginPage: LoginPage;
  /** Inventory page with the standard user already signed in. */
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  storeApi: StoreApi;
  /** An account created before the test and deleted after it, even if the test fails. */
  account: Account;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },
  inventoryPage: async ({ page, loginPage }, use) => {
    await loginPage.login(users.standard, password);
    await expect(page).toHaveURL(/inventory\.html/);
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  storeApi: async ({ request }, use) => use(new StoreApi(request)),
  account: async ({ storeApi }, use) => {
    const account = newAccount();
    expect((await storeApi.createAccount(account)).responseCode).toBe(201);
    await use(account);
    await storeApi.deleteAccount(account.email, account.password);
  },
});

export { expect };
