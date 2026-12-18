import { renderOrderSummary } from './checkout/orderSummary.js';
import { renderpaymentSummary } from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
//importing cart object from cart-oop
//import '../data/cart-class.js';
//import '../data/backend-practise.js';

loadProducts(() => {
  renderOrderSummary();
  renderpaymentSummary();
});
