import { test, expect } from '@playwright/test';
import { WarningsPage } from '../pages/WarningsPage';

test.describe('Warnings', () => {
  test.describe('Navigation', () => {
    test('Warnings page opens successfully', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.open();

      await expect(page).toHaveURL(/\/warnings\/home$/);

      await expect(warningsPage.warningsAndWatchesLink()).toBeVisible();

      await expect(warningsPage.severeWeatherByRegion()).toBeVisible();
    });

    test('warning tabs are visible', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.open();

      await expect(warningsPage.warningsAndWatchesLink()).toBeVisible();

      await expect(warningsPage.severeWeatherOutlookLink()).toBeVisible();

      await expect(warningsPage.thunderstormOutlookLink()).toBeVisible();

      await expect(warningsPage.marineLink()).toBeVisible();

      await expect(warningsPage.tropicalCycloneActivityLink()).toBeVisible();
    });

    test('warning banner opens Warnings page', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await page.goto('/towns-cities');

      await expect(warningsPage.warningBanner()).toBeVisible();

      await warningsPage.viewAllSevereWeather().click();

      await expect(page).toHaveURL(/\/warnings\/home$/);

      await expect(warningsPage.severeWeatherByRegion()).toBeVisible();
    });
  });

  test.describe('Regional warnings', () => {
    test('regional warning sections are displayed', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.open();

      await expect(warningsPage.severeWeatherByRegion()).toBeVisible();

      await expect(warningsPage.northIslandHeading()).toBeVisible();

      await expect(warningsPage.southIslandHeading()).toBeVisible();

      await expect(warningsPage.otherIslandsHeading()).toBeVisible();
    });
  });

  test.describe('Map legend', () => {
    test.beforeEach(async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.open();
    });

    test('user can open map legend', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.keysButton().click();

      await expect(warningsPage.severeWeatherLegendHeading()).toBeVisible();
    });

    test('map legend displays warning categories', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.keysButton().click();

      await expect(warningsPage.redWarningLegend()).toBeVisible();

      await expect(warningsPage.orangeWarningLegend()).toBeVisible();

      await expect(warningsPage.watchLegend()).toBeVisible();
    });

    test('user can close map legend using Close button', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.keysButton().click();

      await expect(warningsPage.severeWeatherLegendHeading()).toBeVisible();

      await warningsPage.closeButton().click();

      await expect(warningsPage.severeWeatherLegendHeading()).not.toBeVisible();
    });

    test('user can close map legend using Keys button', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.keysButton().click();

      await expect(warningsPage.severeWeatherLegendHeading()).toBeVisible();

      await warningsPage.keysButton().click();

      await expect(warningsPage.severeWeatherLegendHeading()).not.toBeVisible();
    });
  });

  test.describe('Land warning filters', () => {
    test.beforeEach(async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.open();
      await warningsPage.filtersButton().click();

      await expect(warningsPage.landWarningsHeading()).toBeVisible();
    });

    test('all warning filters are enabled by default', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await expect(warningsPage.allFiltersCheckbox()).toBeChecked();

      await expect(warningsPage.thunderstormCheckbox()).toBeChecked();

      await expect(warningsPage.roadSnowfallCheckbox()).toBeChecked();
    });

    test('user can disable and enable all warning filters', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await test.step('Verify default filter state', async () => {
        await expect(warningsPage.allFiltersCheckbox()).toBeChecked();

        await expect(warningsPage.thunderstormCheckbox()).toBeChecked();

        await expect(warningsPage.roadSnowfallCheckbox()).toBeChecked();
      });

      await test.step('Disable all warning filters', async () => {
        await warningsPage.filterLabel('All filters').click();

        await expect(warningsPage.allFiltersCheckbox()).not.toBeChecked();

        await expect(warningsPage.thunderstormCheckbox()).not.toBeChecked();

        await expect(warningsPage.roadSnowfallCheckbox()).not.toBeChecked();
      });

      await test.step('Enable all warning filters again', async () => {
        await warningsPage.filterLabel('All filters').click();

        await expect(warningsPage.allFiltersCheckbox()).toBeChecked();

        await expect(warningsPage.thunderstormCheckbox()).toBeChecked();

        await expect(warningsPage.roadSnowfallCheckbox()).toBeChecked();
      });
    });

    test('user can toggle an individual warning filter', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await test.step('Verify Thunderstorm filter is enabled', async () => {
        await expect(warningsPage.thunderstormCheckbox()).toBeChecked();
      });

      await test.step('Disable Thunderstorm filter', async () => {
        await warningsPage.filterLabel('Thunderstorm').click();

        await expect(warningsPage.thunderstormCheckbox()).not.toBeChecked();

        // Other individual warning filters should remain enabled.
        await expect(warningsPage.roadSnowfallCheckbox()).toBeChecked();
      });

      await test.step('Enable Thunderstorm filter again', async () => {
        await warningsPage.filterLabel('Thunderstorm').click();

        await expect(warningsPage.thunderstormCheckbox()).toBeChecked();
      });
    });
  });

  test.describe('Time frame filters', () => {
    test.beforeEach(async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await warningsPage.open();
      await warningsPage.filtersButton().click();

      await expect(warningsPage.timeFrameHeading()).toBeVisible();
    });

    test('All time frame is selected by default', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await expect(warningsPage.timeFrameRadio('all')).toBeChecked();

      await expect(warningsPage.timeFrameRadio('today')).not.toBeChecked();
    });

    test('selecting a time frame deselects the previous option', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await test.step('Verify All is selected by default', async () => {
        await expect(warningsPage.timeFrameRadio('all')).toBeChecked();

        await expect(warningsPage.timeFrameRadio('today')).not.toBeChecked();
      });

      await test.step('Select Today', async () => {
        await warningsPage.selectTimeFrame('today');

        await expect(warningsPage.timeFrameRadio('today')).toBeChecked();

        await expect(warningsPage.timeFrameRadio('all')).not.toBeChecked();
      });

      await test.step('Select Tomorrow', async () => {
        await warningsPage.selectTimeFrame('tomorrow');

        await expect(warningsPage.timeFrameRadio('tomorrow')).toBeChecked();

        await expect(warningsPage.timeFrameRadio('today')).not.toBeChecked();
      });

      await test.step('Select Later', async () => {
        await warningsPage.selectTimeFrame('later');

        await expect(warningsPage.timeFrameRadio('later')).toBeChecked();

        await expect(warningsPage.timeFrameRadio('tomorrow')).not.toBeChecked();
      });

      await test.step('Restore All time frame', async () => {
        await warningsPage.selectTimeFrame('all');

        await expect(warningsPage.timeFrameRadio('all')).toBeChecked();
      });
    });

    test('user can close filters using Filters button', async ({ page }) => {
      const warningsPage = new WarningsPage(page);

      await expect(warningsPage.landWarningsHeading()).toBeVisible();

      await warningsPage.filtersButton().click();

      await expect(warningsPage.landWarningsHeading()).not.toBeVisible();
    });
  });

  test.describe('Map zoom', () => {
    test.beforeEach(async ({ page }) => {
      const warningsPage = new WarningsPage(page);
      await warningsPage.open();
    });

    test('user can zoom in and zoom out on warnings map', async ({ page }) => {
      const warningsPage = new WarningsPage(page);
      const zoomProxy = warningsPage.mapZoomProxy();

      await test.step('Verify initial zoom level', async () => {
        await expect(zoomProxy).toHaveCSS('transform', /^matrix\(32,\s*0,\s*0,\s*32,/);
      });

      await test.step('Zoom in', async () => {
        await warningsPage.zoomInButton().click();

        await expect(zoomProxy).toHaveCSS('transform', /^matrix\(64,\s*0,\s*0,\s*64,/);
      });

      await test.step('Zoom out', async () => {
        await warningsPage.zoomOutButton().click();

        await expect(zoomProxy).toHaveCSS('transform', /^matrix\(32,\s*0,\s*0,\s*32,/);
      });
    });

    test('user can reset warnings map zoom', async ({ page }) => {
      const warningsPage = new WarningsPage(page);
      const zoomProxy = warningsPage.mapZoomProxy();

      await test.step('Zoom out from default view', async () => {
        await expect(zoomProxy).toHaveCSS('transform', /^matrix\(32,\s*0,\s*0,\s*32,/);

        await warningsPage.zoomOutButton().click();

        await expect(zoomProxy).toHaveCSS('transform', /^matrix\(16,\s*0,\s*0,\s*16,/);
      });

      await test.step('Reset map view', async () => {
        await warningsPage.resetMapButton().click();

        await expect(zoomProxy).toHaveCSS('transform', /^matrix\(32,\s*0,\s*0,\s*32,/);
      });
    });
  });
});
