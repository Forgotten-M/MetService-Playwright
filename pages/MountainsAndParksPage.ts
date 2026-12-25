import { Page } from '@playwright/test';

export class MountainsAndParksPage {
  constructor(private page: Page) {}

  // Page paths
  nationalParksPath = '/mountains-and-parks/national-parks';
  skiFieldsPath = '/mountains-and-parks/ski-fields';

  // Navigation
  async openNationalParks() {
    await this.page.goto(this.nationalParksPath);
  }

  async openSkiFields() {
    await this.page.goto(this.skiFieldsPath);
  }

  nationalParksLink = () =>
    this.page.getByRole('link', {
      name: 'National Parks',
      exact: true,
    });

  skiFieldsLink = () =>
    this.page.getByRole('link', {
      name: 'Ski Fields',
      exact: true,
    });

  // Map
  map = () => this.page.locator('.Map-cartography');

  mapContainer = () => this.page.getByTestId('pw-map-container');

  // Map legend
  keysButton = () =>
    this.page.getByRole('button', {
      name: 'Keys',
    });

  legend = () => this.page.locator('.Legend-body');

  closeLegendButton = () =>
    this.page.getByText('Close', {
      exact: true,
    });

  // Weather conditions
  weatherCondition = (name: string) =>
    this.mapContainer().getByText(name, {
      exact: true,
    });

  // Ski Fields accordions
  forecastIconsButton = () =>
    this.page.getByRole('button', {
      name: 'Forecast Icons',
    });

  skiFieldStatusButton = () =>
    this.page.getByRole('button', {
      name: 'Ski Field Status',
    });

  forecastIconsAccordion = () =>
    this.page.locator('.Accordion-head-wrapper').filter({ hasText: 'Forecast Icons' });

  skiFieldStatusAccordion = () =>
    this.page.locator('.Accordion-head-wrapper').filter({ hasText: 'Ski Field Status' });

  // National Parks locations
  nelsonLakesLocation = () =>
    this.mapContainer().getByText('Nelson Lakes', {
      exact: true,
    });

  nelsonLakesForecast = () => this.mapContainer().getByText('Nelson Lakes National Park Forecast');

  todayForecast = () =>
    this.mapContainer().getByText('Today', {
      exact: true,
    });

  // Ski Fields locations
  hanmerSpringsLocation = () =>
    this.mapContainer().getByText('Hanmer Springs', {
      exact: true,
    });

  hanmerSpringsPageButton = () =>
    this.page.getByRole('button', {
      name: 'Hanmer Springs',
      exact: true,
    });
}
