import { Page } from '@playwright/test';

export class MapsAndRadarPage {
  constructor(private page: Page) {}

  // Page paths

  rainRadarPath = '/maps-radar/rain/radar?range=300&tab=real-time';

  async openRainRadar() {
    await this.page.goto(this.rainRadarPath);
  }

  // Main map navigation

  surfacePressureLink = () =>
    this.page.getByRole('link', {
      name: 'Surface Pressure',
      exact: true,
    });

  hourlyObservationsLink = () =>
    this.page.getByRole('link', {
      name: 'Hourly Observations',
    });

  // Select a Map navigation

  selectMapHeading = () =>
    this.page.getByText('Select a Map', {
      exact: true,
    });

  rainRadarLink = () =>
    this.page.getByRole('link', {
      name: 'Rain Radar image Rain Radar',
    });

  threeDayForecastLink = () =>
    this.page.getByRole('link', {
      name: 'Day Forecast image 3 Day Forecast',
    });

  fiveDayForecastLink = () =>
    this.page.getByRole('link', {
      name: 'Day Forecast image 5 Day Forecast',
    });

  cumulativeRainfallLink = () =>
    this.page.getByRole('link', {
      name: 'Cumulative Rainfall image',
    });

  // Map

  map = () => this.page.locator('#map_canvas');

  mapContainer = () => this.page.getByTestId('pw-map-container');

  // Place names

  placeNamesButton = () => this.page.getByTestId('pw-map-button-additional-0');

  canterburyRadarLabel = () =>
    this.mapContainer().getByText('Canterbury Radar', {
      exact: true,
    });

  // Radar time modes

  radarTab = (name: 'Real time' | 'Last 24 hours') =>
    this.mapContainer().locator('.Tab-item').filter({ hasText: name });

  // Animation

  playButton = () =>
    this.mapContainer().getByRole('button', {
      name: 'play',
      exact: true,
    });

  pauseButton = () =>
    this.mapContainer().getByRole('button', {
      name: 'pause',
      exact: true,
    });

  // Timeline

  scrubberBelt = () => this.page.locator('[data-comp="scrubber-belt"]');

  radarSlider = () => this.scrubberBelt().getByRole('slider');

  sliderHandle = () => this.radarSlider().getByRole('button');

  radarTimestamp = () => this.mapContainer().locator('.scrubber-timestamp');

  sliderTrack = () =>
  this.scrubberBelt().locator('.slider');

  // Information legend

  expandInformationButton = () =>
    this.mapContainer().getByRole('button', {
      name: 'click-expand',
    });

  closeInformationButton = () =>
    this.mapContainer().getByRole('button', {
      name: 'click-close',
    });

  informationContent = () =>
  this.mapContainer().getByTestId('pw-information-dropdown');

  // Map expansion

  expandMapButton = () =>
    this.mapContainer()
      .locator('[role="button"]')
      .filter({
        has: this.page.locator('[data-icon="expand"]'),
      });

  exitExpandedMapButton = () =>
    this.mapContainer()
      .locator('[role="button"]')
      .filter({
        has: this.page.locator('[data-icon="exit"]'),
      });

  // Move the custom radar slider using the mouse.

  async moveSliderTo(percent: number) {
    const slider = this.radarSlider();
    const handle = this.sliderHandle();

    const sliderBox = await slider.boundingBox();
    const handleBox = await handle.boundingBox();

    if (!sliderBox || !handleBox) {
      throw new Error('Radar slider or handle is not visible');
    }

    const clampedPercent = Math.max(0, Math.min(100, percent));

    const startX = handleBox.x + handleBox.width / 2;
    const startY = handleBox.y + handleBox.height / 2;

    const targetX = sliderBox.x + (sliderBox.width * clampedPercent) / 100;

    await this.page.mouse.move(startX, startY);
    await this.page.mouse.down();
    await this.page.mouse.move(targetX, startY, {
      steps: 10,
    });
    await this.page.mouse.up();
  }
}
