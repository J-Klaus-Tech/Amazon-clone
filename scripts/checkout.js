import { renderOrderSummary } from './checkout/orderSummary.js';
import { renderpaymentSummary } from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
import { loadCart } from '../data/cart.js';
//importing cart object from cart-oop
//import '../data/cart-class.js';
//import '../data/backend-practise.js';



/*
PROMISES
  =>Are built-inclasses
    -better way to handle asynchronous code
    -similar to done() function
    -let us wait for some code to finnish before going  to the next step

Resolve
  =>Resolve is a function
    -similar to done() function
    -let us control when to go to the next step
  */

Promise.all([

  new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });

  }),
  
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
      
]).then((values) => {
   console.log(values);
  renderOrderSummary();
  renderpaymentSummary();
});

/* 
new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });

}).then((value) => {
  console.log(value);
  return new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  });

}).then(() => {
    renderOrderSummary();
    renderpaymentSummary();
}); 
 */

 
/* loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderpaymentSummary();
  });
  
}); */
 