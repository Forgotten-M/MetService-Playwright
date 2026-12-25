import { test, expect } from '@playwright/test';
import { MountainsAndParksPage } from '../pages/MountainsAndParksPage';

test.describe('Mountains & Parks', () => {
  test.describe('National Parks', () => {
    test('National Parks page displays a map', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.openNationalParks();

      await expect(page).toHaveURL(/\/mountains-and-parks\/national-parks$/);

      await expect(mountainsPage.map()).toBeVisible();
    });

    test('user can switch from National Parks to Ski Fields and back', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.openNationalParks();

      await mountainsPage.skiFieldsLink().click();

      await expect(page).toHaveURL(/\/mountains-and-parks\/ski-fields$/);

      await expect(mountainsPage.map()).toBeVisible();

      await mountainsPage.nationalParksLink().click();

      await expect(page).toHaveURL(/\/mountains-and-parks\/national-parks$/);

      await expect(mountainsPage.map()).toBeVisible();
    });

    test.describe('Map legend', () => {
      test.beforeEach(async ({ page }) => {
        const mountainsPage = new MountainsAndParksPage(page);

        await mountainsPage.openNationalParks();
      });

      test('user can open map legend', async ({ page }) => {
        const mountainsPage = new MountainsAndParksPage(page);

        await mountainsPage.keysButton().click();

        await expect(mountainsPage.legend()).toBeVisible();
      });

      test('map legend displays weather conditions', async ({ page }) => {
        const mountainsPage = new MountainsAndParksPage(page);

        await mountainsPage.keysButton().click();

        await expect(mountainsPage.weatherCondition('Fine')).toBeVisible();

        await expect(mountainsPage.weatherCondition('Partly Cloudy')).toBeVisible();

        await expect(mountainsPage.weatherCondition('Snow')).toBeVisible();
      });

      test('user can close map legend using Close button', async ({ page }) => {
        const mountainsPage = new MountainsAndParksPage(page);

        await mountainsPage.keysButton().click();

        await expect(mountainsPage.legend()).toBeVisible();

        await mountainsPage.closeLegendButton().click();

        await expect(mountainsPage.legend()).not.toBeVisible();
      });

      test('user can close map legend using Keys button', async ({ page }) => {
        const mountainsPage = new MountainsAndParksPage(page);

        await mountainsPage.keysButton().click();

        await expect(mountainsPage.legend()).toBeVisible();

        await mountainsPage.keysButton().click();

        await expect(mountainsPage.legend()).not.toBeVisible();
      });
    });

    test('user can open Nelson Lakes forecast from map', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.openNationalParks();

      await mountainsPage.nelsonLakesLocation().click();

      // Map coordinates and zoom level are intentionally excluded.
      await expect(page).toHaveURL(/\/national-parks\/nelson-lakes(?:\/|$)/);

      await expect(mountainsPage.nelsonLakesForecast()).toBeVisible();

      await expect(mountainsPage.todayForecast()).toBeVisible();
    });
  });

  test.describe('Ski Fields', () => {
    test.beforeEach(async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.openSkiFields();
    });

    test('Ski Fields page displays a map', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await expect(page).toHaveURL(/\/mountains-and-parks\/ski-fields$/);

      await expect(mountainsPage.map()).toBeVisible();
    });

    test('user can open map legend', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.keysButton().click();

      await expect(mountainsPage.legend()).toBeVisible();
    });

    test('Ski Field Status displays all status types', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.keysButton().click();

      await mountainsPage.skiFieldStatusButton().click();

      await expect(mountainsPage.skiFieldStatusAccordion()).toHaveAttribute(
        'aria-expanded',
        'true',
      );

      await expect(mountainsPage.legend().getByText('Open', { exact: true })).toBeVisible();

      await expect(mountainsPage.legend().getByText('On Hold', { exact: true })).toBeVisible();

      await expect(mountainsPage.legend().getByText('Closed', { exact: true })).toBeVisible();
    });

    test('opening one accordion closes the other', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.keysButton().click();

      await mountainsPage.forecastIconsButton().click();

      await expect(mountainsPage.forecastIconsAccordion()).toHaveAttribute('aria-expanded', 'true');

      await mountainsPage.skiFieldStatusButton().click();

      await expect(mountainsPage.forecastIconsAccordion()).toHaveAttribute(
        'aria-expanded',
        'false',
      );

      await expect(mountainsPage.skiFieldStatusAccordion()).toHaveAttribute(
        'aria-expanded',
        'true',
      );

      await mountainsPage.forecastIconsButton().click();

      await expect(mountainsPage.forecastIconsAccordion()).toHaveAttribute('aria-expanded', 'true');

      await expect(mountainsPage.skiFieldStatusAccordion()).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });

    test('user can close Ski Fields legend', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.keysButton().click();

      await expect(mountainsPage.legend()).toBeVisible();

      await mountainsPage.closeLegendButton().click();

      await expect(mountainsPage.legend()).not.toBeVisible();
    });

    test('user can open Hanmer Springs forecast from map', async ({ page }) => {
      const mountainsPage = new MountainsAndParksPage(page);

      await mountainsPage.hanmerSpringsLocation().click();

      await expect(page).toHaveURL(/\/mountains-and-parks\/ski-fields\/hanmer-springs$/);

      await expect(mountainsPage.hanmerSpringsPageButton()).toBeVisible();
    });
  });
});
