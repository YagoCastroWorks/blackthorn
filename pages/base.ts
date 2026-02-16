import { test as base, expect, APIRequestContext } from '@playwright/test'
import { LoginPage } from './LoginPage'
import { CartPage } from './CartPage'
import { ProductsPage } from './ProductsPage'
import { CheckoutPage } from './CheckoutPage'



export const test = base.extend<{
  loginPage: LoginPage
  cartPage: CartPage
  productPage: ProductsPage
  checkoutPage: CheckoutPage
  apiUtils: APIRequestContext


}>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
   cartPage: async ({ page }, use) => {
    await use(new CartPage(page))
  },
   productPage: async ({ page }, use) => {
    await use(new ProductsPage(page))
  },
   checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page))
  },
  apiUtils: async ({ request }, use) => {
    await use(request);
  },
  
  
})
export { expect }
