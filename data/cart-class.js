import { addToCart } from "./cart.js";

/*CLASS*/

class Cart {

  
    /* export let cart = JSON.parse(localStorage.getItem('cart')); */

    //This is an updated one, the top one had some errors

  cartItems;
  #localStorageKey;//THE # MAKES THE LOCALSTORAGE PRIVATE


  constructor(localStorageKey) { 

  this.#localStorageKey = localStorageKey;
  this.#loadFromStorage();

  };



      //Just a function for loading from localStorage
    #loadFromStorage() {
  
      try {
        this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || null;
      } catch {
        this.cartItems = null;
      }

      /*::CODE ABOVE!!!::instaed of using default values, we now get our cart from local storage*/

      //when we first open page, we now give local storage a default vallue :below:
      if (!this.cartItems) {
        this.cartItems = [{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        }, {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }];
      }
  }



  //saving whats in the cart to local storage
    saveToStorage() {
      localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    }




    //adding to cart function
    addToCart(productId) {
      //checking if product is already in the array
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });
    
      //if it is, increase qtty by 1 if not, add it
      if (matchingItem) {
        matchingItem.quantity += 1;
      } else {
        this.cartItems.push({
          productId: productId,
          quantity: 1,
          deliveryOptionId: '1'
        });
      }
  
      //saving/updating local storage everytime we update our page
      this.saveToStorage();
    }


  
  
      //function with steps for removing a product from the page
    removeFromCart(productId) {
      //st.1;create new array
      const newCart = [];
      //st.2;loop through cart
      this.cartItems.forEach((cartItem) => {
        //3.;add each product to the new array(newCart), except for this product id(one pressed to be deleted)
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        }
      });


      //now taking the updated new cart above and replacing the cart that was there before it. check above(top) them
      this.cartItems = newCart;
  
      //saving/updating local storage everytime we update our page
      this.saveToStorage();
  }
  



    //updating delivery options in the cart
    updateDeliveryOption(productId, deliveryOptionId) {
      //checking if product is already in the array
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      matchingItem.deliveryOptionId = deliveryOptionId;

      //now, with the above[immediately on top] , we have to update local storage too
      this.saveToStorage();
  
    }


};



const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');






console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);

