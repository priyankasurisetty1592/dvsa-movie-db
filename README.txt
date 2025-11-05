# Movie DB Test Automation setup

Automated tests for The Movie Database using Playwright.

## Setup

npm install
npx playwright install

## Run Tests

npm test                # Run all tests
npm run test:headed     # Watch tests run in browser
npm run test:report     # View test results

## What's Tested

Two movies are tested:
- Shaun of the Dead - Checks if Simon Pegg, Kate Ashfield, and Nick Frost are in the cast
- Hot Fuzz - Verifies actors and their character names

## Test Data

Located in test-data/:
- film_urls.yml - Movie URLs
- cast_lists/hot_fuzz.json - Expected cast info


