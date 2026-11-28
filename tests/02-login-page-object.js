import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('login berhasil menggunakan Page Object', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('login gagal menggunakan Page Object', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'salah');

  await expect(loginPage.error).toContainText(
    'Username and password do not match'
  );
});