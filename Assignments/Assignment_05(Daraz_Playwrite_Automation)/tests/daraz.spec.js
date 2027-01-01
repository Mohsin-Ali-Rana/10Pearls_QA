const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');

let homePage;
let resultsPage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  resultsPage = new SearchResultsPage(page);
  await homePage.open();
});

// Task 2: Navigate to Daraz.pk
test('Home page loads successfully', async ({ page }) => {
  await expect(page).toHaveURL(/daraz\.pk/);
  await expect(page).toHaveTitle(/Daraz/i);
  await expect(homePage.searchBox).toBeVisible();
});

// Task 3: Search for "electronics"
test('Search for electronics shows the results page', async ({ page }) => {
  await homePage.search('electronics');
  await expect(page).toHaveURL(/q=electronics/);
  await expect(resultsPage.productCards.first()).toBeVisible();
});

// Task 4: Apply brand filter
test('Brand filter is applied and results are updated', async ({ page }) => {
  await homePage.search('electronics');
  await resultsPage.applyBrandFilter();
  await expect(resultsPage.firstBrandOption).toBeChecked();
  await expect(resultsPage.productCards.first()).toBeVisible();
});

// Task 5: Apply price filter 500 - 5000
test('Price filter 500 to 5000 is applied', async ({ page }) => {
  await homePage.search('electronics');
  await resultsPage.applyPriceFilter(500, 5000);
  await expect(page).toHaveURL(/price=500-5000/);
  await expect(resultsPage.productCards.first()).toBeVisible();
});

// Task 6: Validate product count
test('Product count is greater than zero', async () => {
  await homePage.search('electronics');
  const count = await resultsPage.getProductCount();
  console.log('Products displayed: ' + count);
  expect(count).toBeGreaterThan(0);
});

// Task 7: Open product details page
test('Product details page opens', async ({ page }) => {
  await homePage.search('electronics');
  await resultsPage.openFirstProduct();
  const productPage = new ProductDetailsPage(page);
  await expect(page).toHaveURL(/\/products\//);
  await expect(productPage.title).toBeVisible();
});

// Task 8: Verify free shipping availability
test('Free Shipping label is visible when available', async ({ page }) => {
  await homePage.search('electronics');
  await resultsPage.openFirstProduct();
  const productPage = new ProductDetailsPage(page);
  await expect(productPage.title).toBeVisible();
  if (await productPage.isFreeShippingAvailable()) {
    await expect(productPage.freeShippingLabel).toBeVisible();
  } else {
    console.log('Free Shipping is not offered for this product');
  }
});
