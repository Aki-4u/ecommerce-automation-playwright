import { password, users } from '../../src/data/users';
import { expect, test } from '../../src/fixtures/test';

test.describe('Login', () => {
  test('standard user reaches the product list @smoke', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  const rejected = [
    { title: 'locked out user', user: users.lockedOut, pass: password, message: 'this user has been locked out' },
    { title: 'wrong password', user: users.standard, pass: 'wrong', message: 'Username and password do not match' },
    { title: 'missing username', user: '', pass: password, message: 'Username is required' },
    { title: 'missing password', user: users.standard, pass: '', message: 'Password is required' },
  ];

  for (const { title, user, pass, message } of rejected) {
    test(`login is refused: ${title}`, async ({ loginPage, page }) => {
      await loginPage.login(user, pass);
      await expect(loginPage.error).toContainText(message);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  test('product list needs a login', async ({ loginPage, page }) => {
    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText('when you are logged in');
  });
});
