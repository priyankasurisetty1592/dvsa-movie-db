const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { MoviePage } = require('../pages/MoviePage');
const { readYamlFile } = require('../utils/data-reader');

// Import test data
const filmUrls = readYamlFile('test-data/film_urls.yml');
const expectedCast = require('../test-data/cast_lists/hot_fuzz.json');

test.describe('Hot Fuzz Cast Verification', () => {
  
  test('should display correct actor and character names in first billed cast', async ({ page }) => {
    
    // Go to the Hot Fuzz movie page
    const homePage = new HomePage(page);
    await homePage.navigateToFilm(filmUrls['Hot Fuzz']);
    
    // Click on Full Cast & Crew
    const moviePage = new MoviePage(page);
    await moviePage.openFullCastAndCrew();
    
    // Get the actual cast from the page
    const actualCast = await moviePage.extractCastWithCharacters();
    
    // Verify that the cast matches what we expect
    moviePage.verifyCastWithCharacters(expectedCast, actualCast);
  });

});
