# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Thunpisit Jantarasiri |
| **Nickname** | Petch |
| **Student ID** | 692115020 |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `items` (all 9) |
| `/menu?category=drink` | `menu.ejs` | `title`, `items` (only that category) |
| `/menu/:id` | `item.ejs` | `title`, `item` |
| `/about` | `about.ejs` | `title`, `shop` |
| unknown item, or any other address | `404.ejs` (status 404) | `title` |

## Screenshot

![My Kad Café menu page](screenshot.png)

## What I learned today

`<% %>` runs code like a loop or an if and shows nothing, `<%= %>` shows a value, and `<%- %>` is for including partials. We use partials so the header and footer are written once. When I added the About link I only had to change header.ejs.

## AI-use statement

I used Claude to write the code for Tasks 1–6 (app.js and the templates), test it, take the screenshot and draft this README.
