# Craft Coffee Shop

The customer-facing shop for Craft Coffee, a Skillwill React course group project. Customers browse coffees and ingredients, build an order with extra ingredients, and see prices in GEL or USD.

The admin panel for the same shop: [craft-coffee-admin](https://github.com/khato21/craft-coffee-admin)

## Features

- **Coffee catalog:** list and detail pages for every coffee and its default ingredients.
- **Ingredients:** list and detail pages; extra ingredients are added to the selected coffee in the cart.
- **Cart:** quantities per coffee and per extra ingredient, with the total price calculated automatically.
- **Currency switch (GEL / USD):** prices convert with the current rate from the Bank of Georgia API.
- **Clear feedback:** a toast message explains that ingredients are sold only with a coffee when no coffee is chosen yet.
- **Error handling:** "not found" messages for invalid coffee and ingredient IDs.

## Architecture

- **`api/apiClient.js`:** one place for what every request shares: headers, the access token and error handling.
- **`services/`:** one file per resource (coffees, ingredients, currency); each only describes its own requests.
- **`context/`:** separate providers for coffees, ingredients, the cart, currency and toasts, so each component does only its own job.
- **Components:** each in its own folder with a matching `.styles.js` file (styled-components).

After reviewer feedback, all API requests were moved out of a single file into this structure, following the Single Responsibility Principle.

## Tech stack

React 19, React Router, Context API, styled-components, lucide-react, Vite, Oxlint.

## Getting started

The app expects the course API running on `http://localhost:8080` (proxied by Vite).

```bash
npm install
cp .env.example .env   # then add your VITE_BYPASS_TOKEN
npm run dev
```
