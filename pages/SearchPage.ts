import { Page } from '@playwright/test';

export class SearchPage {
  constructor(private page: Page) {}

  searchButton = () =>
    this.page.getByRole('button', {
      name: 'Search for a location',
    });

  searchInput = () =>
    this.page.getByRole('textbox', {
      name: 'Search for a location',
    });

  noResultsMessage = () => this.page.getByText('No results found for');

  townsAndCitiesHeading = () =>
    this.page.getByRole('heading', {
      name: 'Towns & Cities',
    });

  resultsContainer = () =>
    this.page.locator('div').filter({
      has: this.page.getByRole('heading', { name: 'Towns & Cities' }),
    });

  visibleResultsWithText = (text: RegExp) =>
    this.resultsContainer().getByText(text).filter({ visible: true });

  async openSearch() {
    await this.searchButton().click();
  }

  async search(location: string) {
    const input = this.searchInput();
    await input.click();
    await input.pressSequentially(location, { delay: 100 });
    await input.press('Enter');
  }
}
