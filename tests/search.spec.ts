import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';

test.describe('Search', () => {
  test('user can search for Kaikoura', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();

    await searchPage.openSearch();
    await searchPage.search('Kaikoura');

    await expect(searchPage.townsAndCitiesHeading()).toBeVisible();

    await expect(searchPage.visibleResultsWithText(/Kaikōura|Kaikoura/i)).not.toHaveCount(0);
  });

  test('search ignores case and diacritics', async ({ page }) => {
    test.setTimeout(50_000);

    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    const searchTerms = ['Kaikōura', 'kaikoura', 'KAIKOURA'];

    for (const term of searchTerms) {
      await homePage.open();

      await searchPage.openSearch();
      await searchPage.search(term);

      await expect(searchPage.townsAndCitiesHeading()).toBeVisible();

      await expect(searchPage.visibleResultsWithText(/Kaikōura|Kaikoura/i)).not.toHaveCount(0);
    }
  });

  test('invalid search displays no results message', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();

    await searchPage.openSearch();
    await searchPage.search('qwerty5235');

    await expect(searchPage.noResultsMessage()).toBeVisible();
  });

  test('empty search does not perform a search', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();

    await searchPage.openSearch();
    await searchPage.searchInput().press('Enter');

    await expect(searchPage.noResultsMessage()).not.toBeVisible();

    await expect(page).toHaveURL('/');
  });
});
