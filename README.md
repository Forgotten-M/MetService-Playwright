# MetService UI Test Automation

![Playwright Tests](https://github.com/Forgotten-M/MetService-Playwright/actions/workflows/playwright.yml/badge.svg)

Playwright + TypeScript UI test suite for [MetService](https://www.metservice.com/) — New Zealand's official weather service.

## Overview

This project demonstrates UI test automation using Playwright and TypeScript with the Page Object Model (POM). Tests cover key user journeys on metservice.com: navigation, search, forecast pages, favourites, maps & radar, and weather warnings.

The suite is configured for a New Zealand user context:

- `locale: 'en-NZ'`
- `timezoneId: 'Pacific/Auckland'`

Tests are run **one at a time** (`workers: 1`) to avoid unnecessary load on the public MetService site.

## Tech Stack

- **Playwright**
- **TypeScript**
- **Page Object Model** — page objects in `pages/`, tests in `tests/`
- **Test data** — locations kept in `data/locations.ts`
- **GitHub Actions**

## Project Structure

```
MetService/
├── data/
│ └── locations.ts
├── pages/
│ ├── FavouritesPage.ts
│ ├── ForecastPage.ts
│ ├── HomePage.ts
│ ├── MapsAndRadarPage.ts
│ ├── MountainsAndParksPage.ts
│ ├── SearchPage.ts
│ └── WarningsPage.ts
├── tests/
│ ├── favourites.spec.ts
│ ├── forecast.spec.ts
│ ├── homepage.spec.ts
│ ├── maps-and-radar.spec.ts
│ ├── mountains-and-parks.spec.ts
│ ├── navigation.spec.ts
│ ├── search.spec.ts
│ └── warnings.spec.ts
├── playwright.config.ts
└── package.json
```

## Testing Approach

- **Page Object Model** — locators and page actions live in `pages/`, tests focus on behaviour.
- **Representative subsets** — the goal is to demonstrate testing logic and patterns rather than exhaustively cover every tab and section.
- **Stable locators** — prefer `getByRole`, `getByTestId`, `getByText` over CSS selectors.
- **Waiting** — assertions rely on Playwright's auto-waiting and `expect.poll` where animations are involved.
- **CI on demand** — GitHub Actions workflow is triggered manually (`workflow_dispatch`) to avoid unnecessary load on the external site.

## Getting Started

```bash
npm install
npx playwright install
npx playwright test
```

To run a single spec:

```bash
npx playwright test tests/search.spec.ts
```

## Author

Marina Oleinikova
