# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Thunpisit Jantarasiri |
| **Nickname** | Petch |
| **Student ID** | 692115020 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.png)

## What I learned today

fetch needs two awaits because the first one gets the response and the second one (res.json()) reads the data. While loading, my page shows "Loading menu…" and if it fails it shows a red error message.


## AI-use statement

I used Claude to help me write and understand the code, and to fix my VS Code and git problems.
