// Page Object for the Daraz.pk home page
class HomePage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('#q');
  }

  async open() {
    await this.page.goto('/');
    await this.page.keyboard.press('Escape'); // closes a pop-up if one is shown
  }

  async search(keyword) {
    await this.searchBox.fill(keyword);
    await this.searchBox.press('Enter');
  }
}

module.exports = { HomePage };
