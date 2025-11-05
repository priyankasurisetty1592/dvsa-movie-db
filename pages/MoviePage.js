// Page Object for Movie Details Page
 const { expect } = require('@playwright/test');

class MoviePage {
  constructor(page) {
    this.page = page;
  }

  // Click on "Full Cast & Crew" link to go to cast page
  async openFullCastAndCrew() {
    // Click the Full Cast & Crew link
    await this.page.locator('a:has-text("Full Cast & Crew")').click();
    // Wait for page to load
    await this.page.waitForLoadState('domcontentloaded');
  }

  // Get all actor names from the cast page
  async extractActorList() {
    // Make sure page is loaded first
    await this.page.waitForLoadState('domcontentloaded');
    
    // Find all actor link elements on the page
    const actorElements = await this.page.locator('ol.people li p a').all();
    
    // Create empty array to store actor names
    let actors = [];
    
    // Loop through each element and get the text
    for (let i = 0; i < actorElements.length; i++) {
      const actorName = await actorElements[i].textContent();
      actors.push(actorName.trim());
    }
    
    return actors;
  }

  // Extract cast list with their character names
  async extractCastWithCharacters() {
  // Wait for page to be ready
  await this.page.waitForLoadState('domcontentloaded');
  
  // Get all the cast list items from the page
  const castItems = await this.page.locator('ol.people li').all();
  
  // Create empty object to store actor->character mapping
  let result = {};
  
  // Loop through each cast member
  for (let i = 0; i < castItems.length; i++) {
    const item = castItems[i];
    
    // Find the actor name link using locator
    const actorLink = item.locator('p a');
    // Find the character name (it's in the 3rd paragraph)
    const characterPara = item.locator('p:nth-of-type(3)');
    
    // Check if elements exist
    const actorCount = await actorLink.count();
    const characterCount = await characterPara.count();
    
    // Only add if both exist
    if (actorCount > 0 && characterCount > 0) {
      const actorName = await actorLink.textContent();
      const characterName = await characterPara.textContent();
      
      // Make sure both have values after trimming
      const trimmedActor = actorName.trim();
      const trimmedCharacter = characterName.trim();
      
      if (trimmedActor && trimmedCharacter) {
        result[trimmedActor] = trimmedCharacter;
      }
    }
  }
  return result;
}
  
  // Check if expected actors are in the actual list
  verifyCastIncludes(expectedActors, actualActors) {
    // Check each expected actor
    for (let i = 0; i < expectedActors.length; i++) {
      const expectedActor = expectedActors[i];
      
      // See if this actor is in the actual list
      let found = false;
      for (let j = 0; j < actualActors.length; j++) {
        if (actualActors[j].toLowerCase().includes(expectedActor.toLowerCase())) {
          found = true;
          break;
        }
      }
      // If not found, throw error to fail the test
    if (!found) {
      throw new Error(`Actor "${expectedActor}" not found in cast list`);
      }
    }
  }
    

  // Verify cast list matches expected data from JSON
  verifyCastWithCharacters(expectedCast, actualCast) {

  // Check each expected actor and their character
  for (const [expectedActor, expectedCharacter] of Object.entries(expectedCast)) {
    
    // Find matching actor in actual cast (case insensitive)
    const actualCharacter = actualCast[expectedActor];
    
    // Assert actor exists in actual cast
    expect(actualCharacter, `Actor "${expectedActor}" not found in cast list`).toBeDefined();
    
    // Assert character matches (case insensitive comparison)
    expect(
      actualCharacter.toLowerCase(),
      `Character mismatch for ${expectedActor}: Expected "${expectedCharacter}", Got "${actualCharacter}"`
    ).toBe(expectedCharacter.toLowerCase());
  }
}
}

module.exports = { MoviePage };