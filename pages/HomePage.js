// Page Object for The Movie DB Homepage
class HomePage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://www.themoviedb.org';
  }

  // Navigate to homepage
  async navigate() {
    await this.page.goto(this.baseUrl);
  }

  // Navigate to a specific film page using the film ID
  async navigateToFilm(filmId) {
    const filmUrl = `${this.baseUrl}/movie/${filmId}`;
    await this.page.goto(filmUrl);
  }
}

module.exports = { HomePage };
