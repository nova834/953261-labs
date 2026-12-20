import express from "express";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { logger } from "./logger.js";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8"));
const shop = JSON.parse(await readFile(new URL("./data/shop.json", import.meta.url), "utf8"));

let orders = [];
let nextId = 1;

export const app = express();
app.use(logger);

app.get("/api/hello", (req, res) => {
  res.json({ message: "Sawasdee from Kad Café" });
});

app.use(express.static(fileURLToPath(new URL("./public", import.meta.url))));

app.use(express.json());

app.get("/api/shop", (req, res) => {
  res.json(shop);
});

app.get("/api/menu", (req, res) => {
  const { category } = req.query;
  if (!category) return res.json(menu);
  res.json(menu.filter((item) => item.category === category));
});

app.get("/api/menu/:id", (req, res) => {
  const item = menu.find((item) => item.id === req.params.id);
  if (!item) return res.status(404).json({ error: `No menu item with id ${req.params.id}` });
  res.json(item);
});

app.post("/api/orders", (req, res) => {
  const { itemId, qty } = req.body ?? {};
  const item = menu.find((item) => item.id === itemId);
  if (!item) return res.status(400).json({ error: `No menu item with id ${itemId}` });
  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({ error: "qty must be a whole number of 1 or more" });
  }
  const order = { id: nextId, itemId, name: item.name, qty, total: item.price * qty };
  nextId += 1;
  orders.push(order);
  res.status(201).json(order);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.delete("/api/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  const order = orders.find((order) => order.id === id);
  if (!order) return res.status(404).json({ error: `No order with id ${req.params.id}` });
  orders = orders.filter((order) => order.id !== id);
  res.sendStatus(204);
});

app.use("/api", (req, res) => {
  res.status(404).json({ error: `No route ${req.method} ${req.originalUrl}` });
});
