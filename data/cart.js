export let cart = [{
  productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2
}, {
  productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity: 1
}];

//adding to cart function
export function addToCart(productId) { 
  //checking if product is already in the array
    let matchingItem;

cart.forEach((cartItem) => {
  if (productId === cartItem.productId) {
    matchingItem = cartItem;
  }
});
    
    //if it is, increase qtty by 1 if not, add it
    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      cart.push({
      productId: productId,
      quantity: 1
    });
    }
};

//function with steps for removing a product from the page
export function removeFromCart(productId) { 
  //st.1;create new array
  const newCart = [];
//st.2;loop through cart
  cart.forEach((cartItem) => {
    //3.;add each product to the new array(newCart), except for this product id(one pressed to be deleted)
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });


  //now taking the updated new cart above and replacing the cart that was there before it. check above(top) them
cart = newCart;
};

