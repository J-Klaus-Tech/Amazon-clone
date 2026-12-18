//importing products from products file
import {products, loadProducts} from '../data/products.js';
//importing cart from cart file
import { cart, addToCart } from '../data/cart.js';
//importing utils/formatCurrency from money.js
import {formatCurrency} from './utils/money.js';

/*load products from backend first*/
loadProducts(renderProductsGrid);


function renderProductsGrid() {
    


  //combining all the strings together
  let productsHTML = '';

  //generating html
  products.forEach((product) => {
    productsHTML += `
    <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <!--polymorphism-->
          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
    `;
    
  });

  document.querySelector('.js-products-grid').innerHTML = productsHTML;


  //function for the inner code: updating cart qtty
  function updateCartQuantity() { 
  //calculating qtty
      let cartQuantity = 0;//where to store qtty

      cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });

      //after calculating, we get the qtty to the page
      document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
  };

  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      
      const productId = button.dataset.productId;

      addToCart(productId);

      
      updateCartQuantity();
    });
  });


};