import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Navigation', () => {
  test.describe('Main navigation', () => {
    test('Towns & Cities link leads to correct page', async ({ page }) => {
      const homePage = new HomePage(page);

      await homePage.open();
      await homePage.townsAndCitiesLink().click();

      await expect(page).toHaveURL(/towns-cities/);

      await expect(page.getByRole('heading', { name: 'North Island' })).toBeVisible();

      await expect(page.getByRole('heading', { name: 'South Island' })).toBeVisible();
    });

    test('News link leads to correct page', async ({ page }) => {
      const homePage = new HomePage(page);

      await homePage.open();
      await homePage.newsLink().click();

      await expect(page).toHaveURL(/weather-news/);

      await expect(
        page.getByRole('link', {
          name: 'Weather News',
          exact: true,
        }),
      ).toBeVisible();
    });

    test('Warnings link leads to correct page', async ({ page }) => {
      const homePage = new HomePage(page);

      await homePage.open();
      await homePage.warningsLink().click();

      await expect(page).toHaveURL(/warnings/);

      await expect(
        page.getByRole('link', {
          name: 'Warnings & Watches',
        }),
      ).toBeVisible();
    });
  });

  test.describe('More menu', () => {
    test('Weather for Business link opens correct page', async ({ page, context }) => {
      const homePage = new HomePage(page);

      await homePage.open();
      await homePage.moreButton().click();

      const newPagePromise = context.waitForEvent('page');

      await homePage.weatherForBusinessLink().click();

      const businessPage = await newPagePromise;
      await businessPage.waitForLoadState();

      await expect(businessPage).toHaveURL(/industries/);

      await expect(
        businessPage.getByRole('heading', {
          name: 'Weather for Business',
        }),
      ).toBeVisible();
    });

    test('Contact Us link opens correct page', async ({ page, context }) => {
      const homePage = new HomePage(page);

      await homePage.open();
      await homePage.moreButton().click();

      const newPagePromise = context.waitForEvent('page');

      await homePage.contactUsLink().click();

      const contactPage = await newPagePromise;
      await contactPage.waitForLoadState();

      await expect(contactPage).toHaveURL(/contact-us/);

      await expect(
        contactPage.getByRole('heading', {
          name: 'Ways to contact us',
        }),
      ).toBeVisible();
    });
  });
  test.describe('Mobile navigation', () => {
    test.use({
      viewport: { width: 375, height: 667 },
    });

    test.beforeEach(async ({ page }) => {
      const homePage = new HomePage(page);
      await homePage.open();
    });

    test('burger menu appears on mobile viewport', async ({ page }) => {
      const homePage = new HomePage(page);

      await expect(homePage.burgerMenuButton()).toBeVisible();
    });

    test('main navigation is hidden on mobile viewport', async ({ page }) => {
      const homePage = new HomePage(page);

      // Primary navigation links should not be visible
      // while the mobile menu is closed.

      await expect(homePage.townsAndCitiesLink()).not.toBeInViewport();

      await expect(homePage.mapsAndRadarLink()).not.toBeInViewport();

      await expect(homePage.warningsLink()).not.toBeInViewport();
    });

    test('burger menu opens primary navigation', async ({ page }) => {
      const homePage = new HomePage(page);

      await homePage.burgerMenuButton().click();

      await expect(homePage.townsAndCitiesLink()).toBeInViewport();

      await expect(homePage.mapsAndRadarLink()).toBeInViewport();

      await expect(homePage.warningsLink()).toBeInViewport();
    });
    test('burger menu closes primary navigation', async ({ page }) => {
      const homePage = new HomePage(page);

      await homePage.burgerMenuButton().click();

      await expect(homePage.townsAndCitiesLink()).toBeInViewport();
      await expect(homePage.mapsAndRadarLink()).toBeInViewport();
      await expect(homePage.warningsLink()).toBeInViewport();

      await homePage.burgerMenuButton().click();

      await expect(homePage.townsAndCitiesLink()).not.toBeInViewport();
      await expect(homePage.mapsAndRadarLink()).not.toBeInViewport();
      await expect(homePage.warningsLink()).not.toBeInViewport();
    });
  });
});
