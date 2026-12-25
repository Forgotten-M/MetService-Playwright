import { Page } from '@playwright/test';

export class ForecastPage {
  constructor(private page: Page) {}

  async open(path: string) {
    await this.page.goto(path);
  }

  locationButton = (name: string | RegExp) => this.page.getByRole('button', { name });

  next48HoursLink = () =>
    this.page.getByRole('link', {
      name: 'Next 48 Hours',
    });

  sevenDaysLink = () =>
    this.page.getByRole('link', {
      name: '7 Days',
    });

  extendedLink = () =>
    this.page.getByRole('link', {
      name: 'Extended',
    });

  airborneAllergenLink = () =>
    this.page.getByRole('link', {
      name: 'Airborne Allergens',
    });

  warningBar = () => this.page.getByTestId('pw-warning-bar-loaded');

  todayHeading = () =>
    this.page.getByRole('heading', {
      name: 'Today',
    });

  airborneAllergenHeading = (location: string) =>
    this.page.getByText(new RegExp(`^Airborne Allergen Forecast for ${location}$`));

  dayCards = () => this.page.locator('[data-dd-action-name^="city-forecast-tab-"]');

  dayHeadings = () => this.dayCards().locator('h4:first-of-type');
}
