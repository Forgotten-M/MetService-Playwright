import { Page } from '@playwright/test';

export class WarningsPage {
  constructor(private page: Page) {}

  // Page paths

  warningsPath = '/warnings/home';

  async open() {
    await this.page.goto(this.warningsPath);
  }

  // Navigation

  warningsLink = () =>
    this.page.getByRole('link', {
      name: 'Warnings',
      exact: true,
    });

  warningsAndWatchesLink = () =>
    this.page.getByRole('link', {
      name: 'Warnings & Watches',
    });

  severeWeatherOutlookLink = () =>
    this.page.getByRole('link', {
      name: 'Severe Weather Outlook',
    });

  thunderstormOutlookLink = () =>
    this.page.getByRole('link', {
      name: 'Thunderstorm Outlook',
    });

  marineLink = () =>
    this.page
      .locator('#sticky-bar-context-primary-section')
      .getByRole('link', {
        name: 'Marine',
      });

  tropicalCycloneActivityLink = () =>
    this.page.getByRole('link', {
      name: 'Tropical Cyclone Activity',
    });

  // Warning banner

  warningBanner = () =>
    this.page.locator('.WeatherWarning-header');

  viewAllSevereWeather = () =>
    this.page.getByText('View all severe weather');

  // Regional warnings

  severeWeatherByRegion = () =>
    this.page.getByText('Severe Weather by Region');

  northIslandHeading = () =>
    this.page.getByRole('heading', {
      name: 'North Island',
    });

  southIslandHeading = () =>
    this.page.getByRole('heading', {
      name: 'South Island',
    });

  otherIslandsHeading = () =>
    this.page.getByRole('heading', {
      name: 'Other Islands',
    });

  // Map

  map = () =>
    this.page.locator('#map_canvas');

  mapContainer = () =>
    this.page.getByTestId('pw-map-container');

  // Map legend

  keysButton = () =>
    this.page.getByRole('button', {
      name: 'Keys',
    });

  severeWeatherLegendHeading = () =>
    this.page.getByRole('heading', {
      name: 'SEVERE WEATHER',
      exact: true,
    });

  redWarningLegend = () =>
    this.mapContainer().getByText('Red Warning');

  orangeWarningLegend = () =>
    this.mapContainer().getByText('Orange Warning');

  watchLegend = () =>
    this.mapContainer().getByText('Watch', {
      exact: true,
    });

  // Map filters

  filtersButton = () =>
    this.page.getByRole('button', {
      name: 'Filters',
    });

  landWarningsHeading = () =>
    this.mapContainer().getByText('Land Warnings');

  timeFrameHeading = () =>
    this.page.getByText('Time Frame');

  closeButton = () =>
    this.page.getByText('Close', {
      exact: true,
    });

  // Checkboxes

  // Locate the native input inside its labelled container
  // to avoid depending on the visual SVG checkbox.

  filterCheckbox = (name: string) =>
    this.page
      .locator('label.Checkbox')
      .filter({ hasText: name })
      .locator('input[type="checkbox"]');

  filterLabel = (name: string) =>
    this.page
      .locator('label.Checkbox')
      .filter({ hasText: name });

  allFiltersCheckbox = () =>
    this.filterCheckbox('All filters');

  thunderstormCheckbox = () =>
    this.filterCheckbox('Thunderstorm');

  heavySnowCheckbox = () =>
    this.filterCheckbox('Heavy Snow');

  roadSnowfallCheckbox = () =>
    this.filterCheckbox('Road Snowfall');

  // Time Frame radio buttons

  // Radio inputs have separate name attributes,
  // so selection is checked through their individual IDs.

  timeFrameRadio = (
    name: 'all' | 'today' | 'tomorrow' | 'later'
  ) =>
    this.page.locator(`#radio-date-${name}`);

  timeFrameLabel = (
    name: 'all' | 'today' | 'tomorrow' | 'later'
  ) =>
    this.page.locator(`label[for="radio-date-${name}"]`);

  async selectTimeFrame(
    name: 'all' | 'today' | 'tomorrow' | 'later'
  ) {
    await this.timeFrameLabel(name).click();
  }

  // Map controls

  zoomInButton = () =>
    this.page.getByTestId('pw-map-button-zoom-in');

  zoomOutButton = () =>
    this.page.getByTestId('pw-map-button-zoom-out');

  resetMapButton = () =>
    this.page.getByTestId('pw-map-button-reset');

  mapZoomProxy = () =>
  this.page.locator('#map_canvas .leaflet-proxy');

  selectedWarningMarker = () =>
    this.page.getByTestId(
      'marker-selected-warning-marker'
    );
}