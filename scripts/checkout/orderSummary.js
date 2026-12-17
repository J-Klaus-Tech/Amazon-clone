//save the data in js
//importing cart from cart.js
import { cart,removeFromCart,updateDeliveryOption } from '../../data/cart.js';
//importing products from cart.js
import { products, getProduct } from '../../data/products.js';
//importing utils/formatCurrency from money.js
import { formatCurrency } from '../utils/money.js';
import { hello } from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

import { deliveryOptions, getDeliveryOption } from '../../data/deliveryOptions.js';
import { renderpaymentSummary } from './paymentSummary.js';

/* hello();
//get dayjs()
const today = dayjs();

//do calcculations to/or adding the no. of days/time
const deliveryDate = today.add(7, 'days');//takes two parameters, the no. of time/days and the 'length intended';--> "in a dtring"

//then displaying the date/day/time in an easy-to-read format
console.log(deliveryDate.format('dddd, MMMM D')); */

/*UPDATING THE PAGE: WE'VE RERUN THE CODE-WE'VE USED A FUNCTION [BELOW"immediatelly"] FOR THAT*/
export function renderOrderSummary() {
  //NB:Render means display on the page

  //storing result generateg
  let cartSummaryHTML = '';

  //generating html
  cart.forEach((cartItem) => {
    //getting product id out of cart
    const productId = cartItem.productId;

    //creating variable saving full product details
  const matchingProduct = getProduct(productId);
   
    //getting full delivery option id to update Delivery date: [check html]
    const deliveryOptionId = cartItem.deliveryOptionId;

   const deliveryOption = getDeliveryOption(deliveryOptionId);

        //calling todays date
      const today = dayjs();
      //days to deliver
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        'days'
      );
      //displaying in easy-to-read-format
      const dateString = deliveryDate.format(
        'dddd, MMMM D'
      );
    
    cartSummaryHTML += `
    <div class = "cart-item-container
     js-cart-item-container
     js-cart-item-container-${matchingProduct.id} ">
      <div class="delivery-date">
        Delivery date: ${dateString}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="product-quantity js-product-quantity-${matchingProduct.id}">
            <span>
              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary">
              Update
            </span>
            <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
        
        <!--inserting the delivery options-->

        ${deliveryOptionsHTML(matchingProduct, cartItem)}
        
        </div>
      </div>
    </div>
    `;

  });
  //delivery options
  function deliveryOptionsHTML(matchingProduct, cartItem) {

    //finalyy[last step] combining all html together
    let html = '';

    deliveryOptions.forEach((deliveryOption) => {
      //calling todays date
      const today = dayjs();
      //days to deliver
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        'days'
      );
      //displaying in easy-to-read-format
      const dateString = deliveryDate.format(
        'dddd, MMMM D'
      );
      const priceString = deliveryOption.priceCents === 0
        ? 'FREE'
        : `$${formatCurrency(deliveryOption.priceCents)} -`;
      
      //figuring which delivery option shld be checked
      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      
    html += `
    <div class="delivery-option js-delivery-option"
    data-product-id = "${matchingProduct.id}"
    data-delivery-option-id = "${deliveryOption.id}">
        <input type="radio"
        ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${priceString} Shipping
          </div>
        </div>
    </div>

      `
    });

    return html;
  }

  //displaying the html now on the page
  document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

  //deleting items from checkout/cart and updating our page-CHECK removeFromCart(); in cart.js

  //1.deleting items from checkout/cart
  document.querySelectorAll('.js-delete-link').forEach((link) => { 
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      removeFromCart(productId);
     

      //2.updating
        //i.getting the element first
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      //ii.then deleting the element
      container.remove();

       //regenerating data
      renderpaymentSummary();
    });
  }); 

  //event listener to the radio buttons
  document.querySelectorAll('.delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      //reminder:used shorthand property below
      const {productId, deliveryOptionId} = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);

      renderOrderSummary();

      renderpaymentSummary();


    });
  });

  };
