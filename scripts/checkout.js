import { renderOrderSummary } from './checkout/orderSummary.js';
import { renderpaymentSummary } from './checkout/paymentSummary.js';
import { loadProducts, loadProductsFetch} from '../data/products.js';
import { loadCart } from '../data/cart.js';
//importing cart object from cart-oop
//import '../data/cart-class.js';
//import '../data/backend-practise.js';

/*
ASYNC AWAIT
  =>shortcut for promises
    -makes a function return a promise. Basically wraps the promise into a function

Await
  =>let's write asynchronous code like normal code
    -works as then in 'promise', just that IT IS USED NOW INSIDE ASYNC
    NB: 
      --we can only use await inside an async function.
      --the closest function has to be async
      example;

        async function outerFunction() {
        console.log('hello');

        //we CAN'T use it here
        function innerFunction() {
        await loadProductsFetch();
        }
      }
*/




async function loadPage() { 
  
  //handling errors in async await
  try {
    //we can manually create an error with throw
   // throw 'error1';
      await loadProductsFetch();

  //2nd promise
    const value = await new Promise((resolve, reject) => {
      //goes directly to catch
      //throw 'error2';
      loadCart(() => {
        //reject('error3');
      resolve('value3');
    });
  });
    
  } catch (error){
    console.log('Unexpected error. Please try again later.');
  }



  renderOrderSummary();
  renderpaymentSummary();
  
};
loadPage();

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

/* Promise.all([
 //1st promise
  loadProductsFetch(),

  //2nd promise
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
      
]).then((values) => {
   console.log(values);
  renderOrderSummary();
  renderpaymentSummary();
}); */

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
 