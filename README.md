# Café orders API

Small API behind the café's pickup ordering page.

- `GET /health` – is it up?
- `GET /menu` – the five items and their prices
- `GET /slots` – every 5-minute pickup time in the next 7 days, for the ordering page's time picker
- `POST /orders` – `{ "items": [{ "id": "latte", "quantity": 2 }] }`, 07:00 to 19:00 only
- `GET /orders/:id` – read an order back

Run it: `npm install`, then `npm start` (port 3000, or `PORT`).
Tests: `npm test`. Lint: `npm run lint`.

Hosting: Render web service, deploys automatically on every push to `main`.
