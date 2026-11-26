// 953261 Lab 2 — Kad Café daily report
// Run:  npm start
import { menu } from "./data/menu.js";
import { orders } from "./data/orders.js";
import { menuLine, orderTotal, averageOrder, itemsWithTag } from "./src/cafe.js";

console.log("=== Kad Café menu ===");
menu.forEach((item) => console.log(menuLine(item)));

console.log("\n=== Today's orders ===");
// Part D: one line per order
orders.forEach(function (order) {
  const total = orderTotal(order, menu);
  console.log(order.id + " " + order.customer + " — " + total + " THB");
});

console.log("\n=== Summary ===");
// Part D: number of orders, total sales, average order
const numberOfOrders = orders.length;

const totalSales = orders.reduce(function (sum, order) {
  const total = orderTotal(order, menu);
  return sum + total;
}, 0);

const average = averageOrder(orders, menu);

console.log("Orders: " + numberOfOrders);
console.log("Total sales: " + totalSales + " THB");
console.log("Average order: " + average + " THB");

// Part D: result of my own function
console.log("\n=== Items tagged 'cold' ===");
const coldItems = itemsWithTag(menu, "cold");
const coldText = coldItems.join(", ");
console.log(coldText);