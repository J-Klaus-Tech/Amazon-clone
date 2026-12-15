export const cart = [];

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