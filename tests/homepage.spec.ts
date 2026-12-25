import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage', () => {
  test('homepage loads successfully', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/MetService/i);
  });

  test('main navigation is visible', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();

    await homePage.verifyNavigationVisible();
  });
});
