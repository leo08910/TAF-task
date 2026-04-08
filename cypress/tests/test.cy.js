import { HomePage } from "../page_object/HomePage";
import { ProductPage } from "../page_object/ProductPage";
const homePage = new HomePage();
const productPage = new ProductPage();


describe("My First Test", () => {
  it("Change language", () => {
    homePage.visit();
    homePage.selectLanguage("DE");
    homePage.getSelectedLanguage().should("contain", "DE");
  });

  it("Add product to shopping basket", () => {
    homePage.visit();
    homePage.openFirstProduct();
    productPage.addProductToCart();
    productPage.toast
      .should("be.visible")
      .and("contain", "Product added to shopping cart.");
  });

  it("Prevent adding product to favorites when not logged in", async () => {
    homePage.visit();
    homePage.openFirstProduct();
    productPage.addToFavoritesButton.click();
    productPage.toast
      .should("be.visible")
      .and("contain", "Unauthorized, can not add product to your favorite list.");
  });

  it("Search for an existing product", () => {
    homePage.visit();
    homePage.searchProduct("Pliers");
    homePage.productNames.should("contain", "Pliers");
  });
});
