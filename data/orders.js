import { loadFromStorage } from "./cart.js";

export const orders = JSON.parse(localStorage.getItem('orders')) || [];

//function of adding an order to this array
export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
};

//saving to localStorage
function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
};