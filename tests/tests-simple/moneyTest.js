/*just testing*/
import { formatCurrency } from "../scripts/utils/money.js";

/*
2:TYPES OF TEST CASES
A;Basic test cases
  =testing if the code is working
B;Edge cases
  =test with values that are tricky
*/

/*TEST SUITE*/
//==> a group of tests is called a test suite
console.log('TEST SUITE: format currency');


console.log('converts cents into dollars');

if (formatCurrency(2095) === '20.95') {
  console.log('passed');
} else {
  console.log('failed');
}

console.log('works with 0');

if (formatCurrency(0) === '0.00') {
  console.log('passed');
}else {
  console.log('failed');
}

console.log('rounds up to the nearest cent');

if (formatCurrency(2000.5) === '20.01') {
  console.log('passed');
}else {
  console.log('failed');
}

console.log('rounds down to the nearest cents');

if (formatCurrency(2000.4) === '20.00') {
  console.log('passed');
}else {
  console.log('failed');
}

