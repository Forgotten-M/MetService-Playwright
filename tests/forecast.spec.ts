import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';
import { ForecastPage } from '../pages/ForecastPage';
import { LOCATIONS } from '../data/locations';

test.describe('Forecast page', () => {
  test('user can open forecast for Kaiapoi via search', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const forecastPage = new ForecastPage(page);

    await homePage.open();

    await searchPage.openSearch();
    await searchPage.search(LOCATIONS.kaiapoi.name);

    await page.locator('a').filter({ hasText: 'Kaiapoi, Canterbury Plains' }).click();

    await expect(page).toHaveURL(/kaiapoi/i);

    await expect(forecastPage.locationButton(`${LOCATIONS.kaiapoi.name} - 48 Hours`)).toBeVisible();
  });

  test('user can switch between forecast tabs', async ({ page }) => {
    const forecastPage = new ForecastPage(page);

    await forecastPage.open(LOCATIONS.kaiapoi.path);

    await forecastPage.sevenDaysLink().click();

    await expect(page).toHaveURL(/\/kaiapoi\/7-days$/);

    await expect(forecastPage.locationButton(`${LOCATIONS.kaiapoi.name} - 7 Days`)).toBeVisible();

    await forecastPage.extendedLink().click();

    await expect(page).toHaveURL(/\/kaiapoi\/extended$/);

    await expect(forecastPage.locationButton(`${LOCATIONS.kaiapoi.name} - Extended`)).toBeVisible();

    await forecastPage.airborneAllergenLink().click();

    await expect(page).toHaveURL(/\/kaiapoi\/airborne-allergens$/);

    await expect(forecastPage.airborneAllergenHeading(LOCATIONS.kaiapoi.name)).toBeVisible();

    await forecastPage.next48HoursLink().click();

    await expect(page).toHaveURL(/\/kaiapoi$/);

    await expect(forecastPage.locationButton(`${LOCATIONS.kaiapoi.name} - 48 Hours`)).toBeVisible();
  });

  test('7-day forecast shows Today and six unique weekdays', async ({ page }) => {
    const forecastPage = new ForecastPage(page);

    await forecastPage.open(LOCATIONS.kaiapoi.path);

    await forecastPage.sevenDaysLink().click();

    await expect(page).toHaveURL(/\/kaiapoi\/7-days$/);

    await expect(forecastPage.dayCards()).toHaveCount(7);

    const headings = await forecastPage.dayHeadings().allTextContents();

    expect(headings.filter((h) => h === 'Today')).toHaveLength(1);

    const validDays = ['Today', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    for (const h of headings) {
      expect(validDays).toContain(h);
    }

    expect(new Set(headings).size).toBe(7);
  });
});
