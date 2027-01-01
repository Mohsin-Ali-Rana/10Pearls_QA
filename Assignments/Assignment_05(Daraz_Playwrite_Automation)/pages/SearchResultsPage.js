// Page Object for the search results page (filters and product cards)
class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-qa-locator="product-item"]');
    this.firstBrandOption = page.locator('[data-spm="funnel_filter"]')
      .getByText('Brand', { exact: true })
      .locator('..')
      .getByRole('checkbox')
      .first();
    this.minPriceInput = page.getByPlaceholder('Min');
    this.maxPriceInput = page.getByPlaceholder('Max');
    this.applyPriceButton = this.maxPriceInput.locator('xpath=following::button[1]');
  }

  async applyBrandFilter() {
    await this.firstBrandOption.click();
  }

  async applyPriceFilter(min, max) {
    await this.minPriceInput.fill(String(min));
    await this.maxPriceInput.fill(String(max));
    await this.applyPriceButton.click();
  }

  // counts the product cards shown on the page
  async getProductCount() {
    await this.productCards.first().waitFor();
    return await this.productCards.count();
  }

  async openFirstProduct() {
    await this.productCards.first().locator('a').first().click();
  }
}

module.exports = { SearchResultsPage };
