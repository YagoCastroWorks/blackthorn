import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly hamburgerMenu: Locator
  readonly logoutButton: Locator

  constructor(page: Page) {
    this.page = page;
  
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.hamburgerMenu = page.locator('#react-burger-menu-btn')
    this.logoutButton = page.locator('[data-test="logout-sidebar-link"]');

  }


  async addItemToCart(productName: string) {
    const productRoot = this.inventoryItems.filter({ hasText: productName });
    const addButton = productRoot.locator('button[id^="add-to-cart"]');
    await addButton.click();
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }

  async expectCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async logout() {
    await this.hamburgerMenu.click();
    await this.logoutButton.click();
  }
}