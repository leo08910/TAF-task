export class HomePage {
  get languageSelectButton() {
    return cy.get('[data-test="language-select"]');
  }
  get productNames() {
    return cy.get("[data-test='product-name']");
  }

  get searchInput() {
    return cy.get('[data-test="search-query"]');
  }

  get searchSubmitButton() {
    return cy.get('[data-test="search-submit"]');
  }

  visit() {
    cy.visit("https://practicesoftwaretesting.com/");
  }

  selectLanguage(language) {
    this.languageSelectButton.click();
    cy.get(`[data-test="lang-${language.toLowerCase()}"]`).click();
  }

  getSelectedLanguage() {
    return this.languageSelectButton;
  }
  openFirstProduct() {
    this.productNames.first().click();
  }

  searchProduct(productName) {
    this.searchInput.type(productName);
    this.searchSubmitButton.click();
  }
}
