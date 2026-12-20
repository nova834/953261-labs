# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Thunpisit Jantarasiri |
| **Nickname** | Petch |
| **Student ID** | 692115020 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/hello` | 200, a hello message |
| `GET /api/shop` | 200, the shop |
| `GET /api/menu` | 200, all 9 items |
| `GET /api/menu?category=drink` | 200, only that category |
| `GET /api/menu/:id` | 200, one item · 404 if the id is unknown |
| `POST /api/orders` | 201, the new order · 400 if the item or qty is wrong |
| `GET /api/orders` | 200, all orders |
| `DELETE /api/orders/:id` | 204, no body · 404 if the order does not exist |
| any other `/api` address | 404, `{ error: "No route GET /api/pizza" }` |

## Screenshot

![My Kad Café order page](screenshot.png)

## What I learned today

400 means the request itself is wrong, for example qty is 0. 404 means the thing does not exist, for example menu item X99. Orders are gone after a restart because they are only kept in memory, not in a database.

## AI-use statement

I used Claude to write the code in app.js (Tasks 1–8), test it, take the screenshot and draft this README.
