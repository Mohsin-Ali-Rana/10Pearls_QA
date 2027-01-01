// Page Object for the product details page
class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.pdp-mod-product-badge-title, h1').first();
    this.freeShippingLabel = page.getByText(/free shipping/i).first();
  }

  async isFreeShippingAvailable() {
    return (await this.freeShippingLabel.count()) > 0;
  }
}

module.exports = { ProductDetailsPage };
