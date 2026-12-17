import { addToCart, cart, loadFromStorage} from "../../data/cart.js";


describe('TEST SUITE: Add to cart', () => {
  /*test1*/
  //if true part
  it('adds an existing product to the cart', () => {
     //creating 4th Mock-find what it is
    spyOn(localStorage, 'setItem');

        //creating 3rd Mock-find what it is
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId:'1'

      }]);
    });
    loadFromStorage();
    //calling addToCart
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    //comparing with its length
    expect(cart.length).toEqual(1);
    //checking if localStorage was called[used in true above]
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    //checking first product in the cart
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);

    
  });

  //else;  if false part
  it('adds a new product to the cart', () => {
    //creating 2nd Mock-find what it is
    spyOn(localStorage, 'setItem');
    
    //creating 1st Mock-find what it is
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();

    //calling addToCart
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    //comparing with its length
    expect(cart.length).toEqual(1);
    //checking if localStorage was called[used in true above]
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    //checking first product in the cart
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);

  });
});