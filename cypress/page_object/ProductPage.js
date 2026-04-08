export class ProductPage {
  get addToCartButton() {
    return cy.get('[data-test="add-to-cart"]');
  }

  get addToFavoritesButton() {
    return cy.get('[data-test="add-to-favorites"]');
  }

  get toast() {
    return cy.get(".toast-container");
  }

  addProductToCart() {
    this.addToCartButton.click();
  }
}
