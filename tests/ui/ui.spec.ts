import { test, expect } from '../../pages/base'


test.describe('E2E Scenarios', () => {

  const username=process.env.USER_NAME
  const password=process.env.PASSWORD
  const locked_username=process.env.LOCKED_USER_NAME


  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  /***
  Scenario 1: Successful E2E Purchase (Positive) 
  Given I am logged into the SauceDemo store with "standard_user" 
  When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
  And I complete the checkout process with valid information 
  Then I should see the "Checkout: Complete!" confirmation page
  ***/  
  test(
    'Successful E2E Purchase',
    {
      tag: ['@positive'],
    },
    async ({ loginPage, productPage, cartPage, checkoutPage}) => {
    await loginPage.login(username!, password!);
    
    await productPage.addItemToCart('Sauce Labs Backpack');
    await productPage.goToCart();
    
    await cartPage.checkout();
    await checkoutPage.fillInformation('QA', 'Senior', '12345');
    await checkoutPage.finishOrder();

   await expect(checkoutPage.checkoutConfirmationMessage).toHaveText('Thank you for your order!');

    },
  )

  /***
  Scenario 2: Prevent Checkout with Missing Information (Negative)
  Given I have items in my cart 
  When I proceed to checkout but leave the "Zip/Postal Code" field empty
  Then I should see an error message: "Error: Postal Code is required"
  ***/
  test(
    'Prevent Checkout with Missing Information ',
    {
      tag: ['@negative'],
    },
    async ({ loginPage, productPage, cartPage, checkoutPage }) => {
    await loginPage.login(username!, password!);
    await productPage.addItemToCart('Sauce Labs Bike Light');
    await productPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation('QA', 'Senior', ''); 
    
    await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required'); 
    })


  /***
  Scenario 3: Persistence of Cart after Logout (Edge Case/Session)
  Given I have added an item to the cart
  When I log out and log back in with the same user 
  Then the cart should still contain the previously added item 
  ***/
  test(
    'Persistence of Cart after Logout (Edge Case/Session)',
    {
      tag: ['@edge_case'],
    },
    async ({ loginPage, productPage }) => {
    await loginPage.login(username!, password!);
    await productPage.addItemToCart('Sauce Labs Onesie');
    await productPage.expectCartCount('1');

    await productPage.logout()    

    await loginPage.login(username!, password!);
    await productPage.expectCartCount('1'); 
    })


  /***
  Scenario 4: Invalid Login Attempt (Negative) 
  Given I am on the login page 
  When I attempt to login with "locked_out_user"
  Then I should see an error message regarding account status 
  ***/
  test(
    'Invalid Login Attempt',
    {
      tag: ['@negative'],
    },
   async ({ loginPage }) => {
    await loginPage.login(locked_username!, password!);
    
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
  })


  /***
  Scenario 5: Empty Cart Validation (Edge Case) 
  Given I am on the products page
  When I click on the shopping cart icon without adding items 
  Then the cart list should be empty and the "Checkout" button should be disabled or lead to an empty state
  ***/
  test(
    'Empty Cart Validation',
    {
      tag: ['@edge_case'],
    },
    async ({ loginPage, productPage, cartPage }) => {
    await loginPage.login(username!, password!);
    await productPage.goToCart();
    
    const itemCount = await cartPage.cartItems.count();
    expect(itemCount).toBe(0);
  })

})
