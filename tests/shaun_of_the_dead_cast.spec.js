const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { MoviePage } = require('../pages/MoviePage');
const { readYamlFile } = require('../utils/data-reader');

// Import test data
const filmUrls = readYamlFile('test-data/film_urls.yml');

test.describe('Shaun of the Dead Cast Verification', () => {
  
  test('should include Simon Pegg, Kate Ashfield and Nick Frost in the cast list', async ({ page }) => {
    
    // Navigate to the Shaun of the Dead movie page
    const homePage = new HomePage(page);
    await homePage.navigateToFilm(filmUrls['Shaun of the Dead']);
    
    // Now click on the Full Cast & Crew link
    const moviePage = new MoviePage(page);
    await moviePage.openFullCastAndCrew();
    
    // Extract all the actors from the page
    const actualActors = await moviePage.extractActorList();
    
    // These are the actors we expect to find
    const expectedActors = ['Simon Pegg', 'Kate Ashfield', 'Nick Frost'];
    
    // Verify all expected actors are in the cast list
    moviePage.verifyCastIncludes(expectedActors, actualActors);
  });

});
