import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';
import {loadFromStorage, cart} from "../../data/cart.js";
import { loadProducts, loadProductsFetch } from '../../data/products.js';

describe('TEST SUITE: RenderOrderSummary', () => {

const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';



  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });

  /*creating a hook: a shortcut used in jasmine*/
  //beforeEach hook
  beforeEach(() => {
    //mock storage
spyOn(localStorage, 'setItem');

document.querySelector('.js-tests-container').innerHTML = `

<div class = "js-order-summary"></div>
<div class = "js-payment-summary"></div>

`;

//creating 3rd Mock-find what it is


spyOn(localStorage, 'getItem').and.callFake(() => {
return JSON.stringify([{
productId: productId1,
quantity: 2,
deliveryOptionId: '1'
}, {
productId: productId2,
quantity: 1,
deliveryOptionId: '2'
}]);
});
loadFromStorage();

renderOrderSummary();
  });

  it('displays the cart', () => {

    /*codes here are now run with beforeEach hook*/
    

    //checking if we have 2 of the items in order summary
    //first
    expect(
      document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
    
    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText)
      .toContain('Quantity: 2');
    //second
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText)
      .toContain('Quantity: 1');
    
        /*removing the generated html displayed so it doesnt take addittional lines and push tests to the bottom after every test*/

    document.querySelector('.js-tests-container').innerHTML = '';

  });

  //new test
  it('Removes a product', () => {
    
    /*beforeEach  hook has been applied here*/

  //3rd
    document.querySelector(`.js-delete-link-${productId1}`).click();
    
    //checking that product1 is in the page
  //first
    expect(
      document.querySelectorAll('.js-cart-item-container').length).toEqual(1);

    //checking that product1 is nolonger in the page
  //3rd
    expect(
      document.querySelector(`js-cart-item-container-${productId1}`))
      .toEqual(null);
    //checking that product2 is still on the page
  //4th
    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);

    //5th
    //affter deleting, is the cart itself updated?
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId2);


        /*removing the generated html displayed so it doesnt take addittional lines and push tests to the bottom after every test*/

    document.querySelector('.js-tests-container').innerHTML = '';

  });
});