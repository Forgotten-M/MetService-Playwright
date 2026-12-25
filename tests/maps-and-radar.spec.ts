import { test, expect } from '@playwright/test';
import { MapsAndRadarPage } from '../pages/MapsAndRadarPage';

test.describe('Maps & Radar', () => {
  // Allow additional time for loading dynamic weather maps.
  test.describe.configure({ timeout: 50_000 });

  test.describe('Map navigation', () => {
    test('user can open Surface Pressure', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await mapsPage.openRainRadar();

      await mapsPage.surfacePressureLink().click();

      await expect(page).toHaveURL(/\/maps-radar\/surface-pressure\/tasman-sea-new-zealand$/);

      await expect(
        page.getByRole('button', {
          name: 'Tasman Sea, New Zealand',
        }),
      ).toBeVisible();
    });

    test('user can open 3 Hourly Observations', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await mapsPage.openRainRadar();

      await mapsPage.hourlyObservationsLink().click();

      await expect(page).toHaveURL(/\/maps-radar\/3-hourly-observations$/);

      await expect(
        page.getByRole('heading', {
          name: '3 Hourly Observations',
          exact: true,
        }),
      ).toBeVisible();
    });

    test('user can open 3 Day Forecast', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await mapsPage.openRainRadar();

      await mapsPage.threeDayForecastLink().click();

      await expect(page).toHaveURL(/\/maps-radar\/forecast\/3-days(?:\?|$)/);

      await expect(
        page.getByRole('heading', {
          name: '3 Day Forecast',
          level: 1,
          exact: true,
        }),
      ).toBeVisible();
    });

    test('user can open 5 Day Forecast', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await mapsPage.openRainRadar();

      await mapsPage.fiveDayForecastLink().click();

      await expect(page).toHaveURL(/\/maps-radar\/forecast\/5-days(?:\?|$)/);

      await expect(
        page.getByRole('heading', {
          name: '5 Day Forecast',
          level: 1,
          exact: true,
        }),
      ).toBeVisible();
    });

    test('user can open Cumulative Rainfall', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await mapsPage.openRainRadar();

      await mapsPage.cumulativeRainfallLink().click();

      await expect(page).toHaveURL(/\/maps-radar\/rain\/cumulative-rainfall(?:\?|$)/);

      await expect(
        page.getByRole('heading', {
          name: 'Cumulative Rainfall Forecast',
          exact: true,
        }),
      ).toBeVisible();
    });
  });

  test.describe('Rain Radar', () => {
    test.beforeEach(async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await mapsPage.openRainRadar();
    });

    test('Rain Radar page loads successfully', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await expect(page).toHaveURL(/\/maps-radar\/rain\/radar/);

      await expect(mapsPage.selectMapHeading()).toBeVisible();

      await expect(mapsPage.map()).toBeVisible();
    });

    test('user can hide and show place names', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await test.step('Verify place names are displayed', async () => {
        await expect(mapsPage.placeNamesButton()).toHaveAttribute('title', 'Hide place names');

        await expect(mapsPage.canterburyRadarLabel()).toBeVisible();
      });

      await test.step('Hide place names', async () => {
        await mapsPage.placeNamesButton().click();

        await expect(mapsPage.placeNamesButton()).toHaveAttribute('title', 'Show place names');

        await expect(mapsPage.canterburyRadarLabel()).not.toBeVisible();
      });

      await test.step('Show place names again', async () => {
        await mapsPage.placeNamesButton().click();

        await expect(mapsPage.placeNamesButton()).toHaveAttribute('title', 'Hide place names');

        await expect(mapsPage.canterburyRadarLabel()).toBeVisible();
      });
    });

    test('user can switch radar time modes', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await test.step('Verify Real time is active', async () => {
        await expect(mapsPage.radarTab('Real time')).toHaveClass(/is-active/);
      });

      await test.step('Switch to Last 24 hours', async () => {
        await mapsPage.radarTab('Last 24 hours').click();

        await expect(mapsPage.radarTab('Last 24 hours')).toHaveClass(/is-active/);

        await expect(mapsPage.radarTab('Real time')).not.toHaveClass(/is-active/);
      });

      await test.step('Return to Real time', async () => {
        await mapsPage.radarTab('Real time').click();

        await expect(mapsPage.radarTab('Real time')).toHaveClass(/is-active/);

        await expect(mapsPage.radarTab('Last 24 hours')).not.toHaveClass(/is-active/);
      });
    });

    test('user can play and pause radar animation', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await expect(mapsPage.playButton()).toBeVisible();

      await mapsPage.playButton().click();

      await expect(mapsPage.pauseButton()).toBeVisible();

      await mapsPage.pauseButton().click();

      await expect(mapsPage.playButton()).toBeVisible();
    });

    test('user can expand and collapse radar information', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await test.step('Verify information is collapsed', async () => {
        await expect(mapsPage.expandInformationButton()).toBeVisible();
        await expect(mapsPage.informationContent()).not.toBeVisible();
      });

      await test.step('Expand radar information', async () => {
        await mapsPage.expandInformationButton().click();
        await expect(mapsPage.closeInformationButton()).toBeVisible();
        await expect(mapsPage.informationContent()).toBeVisible();
      });

      await test.step('Collapse radar information', async () => {
        await mapsPage.closeInformationButton().click();
        await expect(mapsPage.informationContent()).not.toBeVisible();
      });
    });

    test('user can expand and collapse radar map', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await test.step('Expand radar map', async () => {
        await expect(mapsPage.expandMapButton()).toBeVisible();

        await mapsPage.expandMapButton().click();

        await expect(mapsPage.exitExpandedMapButton()).toBeVisible();
      });

      await test.step('Return to normal map view', async () => {
        await mapsPage.exitExpandedMapButton().click();

        await expect(mapsPage.expandMapButton()).toBeVisible();
      });
    });

    test('user can change radar frame using timeline slider', async ({ page }) => {
      const mapsPage = new MapsAndRadarPage(page);

      await expect(mapsPage.playButton()).toBeVisible();

      const slider = mapsPage.radarSlider();

      await expect(mapsPage.sliderTrack()).toBeVisible();

      await expect(mapsPage.sliderHandle()).toBeVisible();

      // Place the slider at the beginning of the timeline.
      await mapsPage.moveSliderTo(0);

      const initialValue = await slider.getAttribute('aria-valuenow');

      const initialTimestamp = await mapsPage.radarTimestamp().innerText();

      await test.step('Move slider to another frame', async () => {
        await mapsPage.moveSliderTo(80);

        await expect(slider).not.toHaveAttribute('aria-valuenow', initialValue!);

        await expect(mapsPage.radarTimestamp()).not.toHaveText(initialTimestamp);
      });
    });
  });
});
