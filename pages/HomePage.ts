import { expect, Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  nationalLink = () => this.page.getByRole('link', { name: 'National' });

  townsAndCitiesLink = () => this.page.getByRole('link', { name: 'Towns & Cities' });

  mapsAndRadarLink = () => this.page.getByRole('link', { name: 'Maps & Radar' });

  warningsLink = () => this.page.getByRole('link', { name: 'Warnings' });

  newsLink = () => this.page.getByRole('navigation').getByRole('link', { name: 'News' });

  moreButton = () => this.page.getByRole('button', { name: 'More' });

  weatherForBusinessLink = () => this.page.getByRole('link', { name: 'Weather for business' });

  contactUsLink = () => this.page.getByRole('link', { name: 'Contact Us' });

  burgerMenuButton = () => this.page.getByRole('button', { name: 'Menu' });

  async verifyNavigationVisible() {
    await expect(this.nationalLink()).toBeVisible();
    await expect(this.townsAndCitiesLink()).toBeVisible();
    await expect(this.mapsAndRadarLink()).toBeVisible();
    await expect(this.warningsLink()).toBeVisible();
  }
}
