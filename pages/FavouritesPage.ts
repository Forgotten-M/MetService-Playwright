import { Page } from '@playwright/test';

export class FavouritesPage {
  constructor(private page: Page) {}

  // Favourite button and icon

  favouriteButton = () => this.page.getByTestId('favourite-add-remove-button');

  favouriteIcon = () => this.favouriteButton().locator('use');

  // Favourite links

  favouriteLocationLink = (name: string) => this.page.getByRole('link', { name });

  homepageFavouriteLink = (name: string) =>
    this.page.getByRole('link', {
      name: `My Favourite ${name}`,
    });

  homeLogo = () =>
    this.page.getByRole('link', {
      name: 'MetService - Te Ratonga',
    });

  // Manage Favourites navigation

  favouritesMenuButton = () => this.page.getByTestId('favourite-menu-button');

  manageFavouritesLink = () =>
    this.page.getByRole('link', {
      name: 'Manage favourites',
    });

  favouritesHeading = () =>
    this.page.getByRole('button', {
      name: 'Favourites',
      exact: true,
    });

  async openManageFavourites() {
    await this.favouritesMenuButton().click();
    await this.manageFavouritesLink().click();
  }

  // Manage Favourites list

  favouriteListItem = (name: string) =>
    this.page.locator('li.Draggable-item').filter({ hasText: name });

  moveUpButton = (name: string) => this.favouriteListItem(name).getByLabel('arrow-up');

  moveDownButton = (name: string) => this.favouriteListItem(name).getByLabel('arrow-down');

  removeButton = (name: string) =>
    this.favouriteListItem(name).getByText('Remove', {
      exact: true,
    });

  // Favourite state management

  async ensureLocationIsNotFavourite() {
    const href =
      (await this.favouriteIcon().getAttribute('href')) ??
      (await this.favouriteIcon().getAttribute('xlink:href'));

    if (href?.includes('favourite-solid')) {
      await this.favouriteButton().click();
    }
  }

  async ensureLocationIsFavourite() {
    const href =
      (await this.favouriteIcon().getAttribute('href')) ??
      (await this.favouriteIcon().getAttribute('xlink:href'));

    if (href?.includes('favourite-outline')) {
      await this.favouriteButton().click();
    }
  }

  // Add a location using its direct URL

  async addLocation(path: string) {
    await this.page.goto(path);

    await this.ensureLocationIsFavourite();
  }
}
