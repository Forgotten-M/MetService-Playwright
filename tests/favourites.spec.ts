import { test, expect } from '@playwright/test';
import { ForecastPage } from '../pages/ForecastPage';
import { FavouritesPage } from '../pages/FavouritesPage';
import { LOCATIONS } from '../data/locations';

test.describe('Favourites', () => {
  test.beforeEach(async ({ page }) => {
    const forecastPage = new ForecastPage(page);

    await forecastPage.open(LOCATIONS.kaiapoi.path);
  });

  test('user can add location to favourites', async ({ page }) => {
    const favouritesPage = new FavouritesPage(page);

    await favouritesPage.ensureLocationIsNotFavourite();

    await favouritesPage.favouriteButton().click();

    await expect(favouritesPage.favouriteLocationLink(LOCATIONS.kaiapoi.fullName)).toBeVisible();
  });

  test('favourite location is displayed on homepage', async ({ page }) => {
    const favouritesPage = new FavouritesPage(page);

    await favouritesPage.ensureLocationIsNotFavourite();

    await favouritesPage.favouriteButton().click();

    await favouritesPage.homeLogo().click();

    await expect(favouritesPage.homepageFavouriteLink(LOCATIONS.kaiapoi.fullName)).toBeVisible();
  });

  test('user can open favourite location from homepage', async ({ page }) => {
    const favouritesPage = new FavouritesPage(page);

    await favouritesPage.ensureLocationIsNotFavourite();

    await favouritesPage.favouriteButton().click();

    await favouritesPage.homeLogo().click();

    await favouritesPage.homepageFavouriteLink(LOCATIONS.kaiapoi.fullName).click();

    await expect(page).toHaveURL(LOCATIONS.kaiapoi.path);
  });

  test('user can remove location from favourites', async ({ page }) => {
    const favouritesPage = new FavouritesPage(page);

    await favouritesPage.ensureLocationIsNotFavourite();

    await favouritesPage.favouriteButton().click();

    await favouritesPage.homeLogo().click();

    await expect(favouritesPage.homepageFavouriteLink(LOCATIONS.kaiapoi.fullName)).toBeVisible();

    await page.goto(LOCATIONS.kaiapoi.path);

    await favouritesPage.favouriteButton().click();

    await favouritesPage.homeLogo().click();

    await expect(
      favouritesPage.homepageFavouriteLink(LOCATIONS.kaiapoi.fullName),
    ).not.toBeVisible();
  });

  // Manage Favourites

  test.describe('Manage Favourites', () => {
    test.describe.configure({ timeout: 120_000 });

    test.beforeEach(async ({ page }) => {
      const favouritesPage = new FavouritesPage(page);

      await favouritesPage.addLocation(LOCATIONS.nelson.path);

      await favouritesPage.addLocation(LOCATIONS.dunedin.path);

      await page.goto('/');

      await favouritesPage.openManageFavourites();

      await expect(page).toHaveURL(/\/manage-favourites$/);

      await expect(favouritesPage.favouriteListItem(LOCATIONS.nelson.fullName)).toBeVisible();

      await expect(favouritesPage.favouriteListItem(LOCATIONS.dunedin.fullName)).toBeVisible();
    });

    test('user can manage multiple favourite locations', async ({ page }) => {
      const favouritesPage = new FavouritesPage(page);

      await expect(favouritesPage.favouritesHeading()).toBeVisible();

      await expect(favouritesPage.favouriteListItem(LOCATIONS.nelson.fullName)).toBeVisible();

      await expect(favouritesPage.favouriteListItem(LOCATIONS.dunedin.fullName)).toBeVisible();
    });

    test('user can reorder favourite locations', async ({ page }) => {
      const favouritesPage = new FavouritesPage(page);

      const favouriteItems = page
        .locator('li.Draggable-item')
        .filter({ hasText: /Nelson|Dunedin/ });

      await test.step('Verify initial favourite order', async () => {
        await expect(favouriteItems).toHaveCount(2);

        await expect(favouriteItems.nth(0)).toContainText('Nelson');
        await expect(favouriteItems.nth(1)).toContainText('Dunedin');
      });

      await test.step('Move Dunedin above Nelson', async () => {
        await favouritesPage.moveUpButton(LOCATIONS.dunedin.fullName).click();

        await expect(favouriteItems.nth(0)).toContainText('Dunedin');
        await expect(favouriteItems.nth(1)).toContainText('Nelson');
      });

      await test.step('Restore the original order', async () => {
        await favouritesPage.moveDownButton(LOCATIONS.dunedin.fullName).click();

        await expect(favouriteItems.nth(0)).toContainText('Nelson');
        await expect(favouriteItems.nth(1)).toContainText('Dunedin');
      });
    });

    test('favourite order persists after page reload', async ({ page }) => {
      const favouritesPage = new FavouritesPage(page);

      const favouriteItems = page
        .locator('li.Draggable-item')
        .filter({ hasText: /Nelson|Dunedin/ });

      await test.step('Change favourite order', async () => {
        await expect(favouriteItems.nth(0)).toContainText('Nelson');
        await expect(favouriteItems.nth(1)).toContainText('Dunedin');

        await favouritesPage.moveUpButton(LOCATIONS.dunedin.fullName).click();

        await expect(favouriteItems.nth(0)).toContainText('Dunedin');
        await expect(favouriteItems.nth(1)).toContainText('Nelson');
      });

      await test.step('Reload Manage Favourites', async () => {
        await page.reload();

        await expect(page).toHaveURL(/\/manage-favourites$/);
      });

      await test.step('Verify favourite order is preserved', async () => {
        await expect(favouriteItems.nth(0)).toContainText('Dunedin');
        await expect(favouriteItems.nth(1)).toContainText('Nelson');
      });
    });

    test('user can remove a location from Manage Favourites', async ({ page }) => {
      const favouritesPage = new FavouritesPage(page);

      await test.step('Remove Nelson from favourites', async () => {
        await favouritesPage.removeButton(LOCATIONS.nelson.fullName).click();
      });

      await test.step('Verify Nelson is removed', async () => {
        await expect(favouritesPage.favouriteListItem(LOCATIONS.nelson.fullName)).not.toBeVisible();
      });

      await test.step('Verify Dunedin remains in favourites', async () => {
        await expect(favouritesPage.favouriteListItem(LOCATIONS.dunedin.fullName)).toBeVisible();
      });
    });
  });
});
