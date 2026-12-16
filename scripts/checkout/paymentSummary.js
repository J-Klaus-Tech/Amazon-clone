import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliveryOption } from '../../data/deliveryOptions.js';
import {formatCurrency} from "../utils/money.js";


export function renderpaymentSummary() {
  /*A:SAVING THE DATA--Module[we r using or following MVC]*/
  let productPriceCents = 0;
  let shippingPriceCents = 0;
  
  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    //total items cost
    productPriceCents += product.priceCents * cartItem.quantity;
    //shipping and handling
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents;
    
    
  });
  //total before tax
  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  //tax
  const taxCents = totalBeforeTaxCents * 0.1;
 //total after tax
  const totalCents = totalBeforeTaxCents + taxCents;



  /*B:GENERATING THE HTML--View[we r using or following MVC]*/
  const paymentSummaryHTML = `
  <div class="payment-summary-title">
    Order Summary
  </div>

  <div class="payment-summary-row">
    <div>Items (3):</div>
    <div class="payment-summary-money">
    $${formatCurrency(productPriceCents)}
    </div>
  </div>

  <div class="payment-summary-row">
    <div>Shipping &amp; handling:</div>
    <div class="payment-summary-money">
    $${formatCurrency(shippingPriceCents)}
    </div>
  </div>

  <div class="payment-summary-row subtotal-row">
    <div>Total before tax:</div>
    <div class="payment-summary-money">
    $${formatCurrency(totalBeforeTaxCents)}
    </div>
  </div>

  <div class="payment-summary-row">
    <div>Estimated tax (10%):</div>
    <div class="payment-summary-money">
    $${formatCurrency(taxCents)}
    </div>
  </div>

  <div class="payment-summary-row total-row">
    <div>Order total:</div>
    <div class="payment-summary-money">
    $${formatCurrency(totalCents)}
    </div>
  </div>

  <button class="place-order-button button-primary">
    Place your order
  </button>
  `;

  //PUTTING everything generated ON THE PAGE
  document.querySelector('.js-payment-summary')
    .innerHTML = paymentSummaryHTML;
  
    /*C:Making it interactive[updative]--Controller[we r using or following MVC]*/

};