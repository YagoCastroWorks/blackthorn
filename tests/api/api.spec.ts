import { test, expect } from '../../pages/base'

test.describe('API Validation - SauceDemo Inventory', () => {

  test('API: Contract and integrity validation', async ({ apiUtils }) => {
  const response = await apiUtils.get('https://fakestoreapi.com/products/1');
  
  expect(response.ok()).toBeTruthy();
  const product = await response.json();

  expect(product).toMatchObject({
    id: expect.any(Number),
    price: expect.any(Number),
    title: expect.any(String)
  });
});
});