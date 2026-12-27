// 953261 Lab 5 — the Kad Café website: every page is built on the server with EJS.
// Write one task, save, and run  npm test.  Keep the order of the tasks in this file.
import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8")); // array of 9 items
const shop = JSON.parse(await readFile(new URL("./data/shop.json", import.meta.url), "utf8")); // one object

export const app = express();
app.use(logger);
app.use(express.static("public")); // only style.css is in public this week

// Task 1a — tell Express that the templates are .ejs files (they are in the views folder).
app.set("view engine", "ejs");

// Task 1b — GET / → render views/home.ejs with { title: "Home", shop }
app.get("/", (req, res) => {
  res.render("home", { title: "Home", shop });
});
