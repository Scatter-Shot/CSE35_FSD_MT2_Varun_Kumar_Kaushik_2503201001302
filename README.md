# SimpleShop - Responsive Shopping Cart Application

A beginner-friendly full-stack shopping cart application built with a **React (Vite)** frontend and an **Express.js** backend.

Products are fetched from the online API `https://dummyjson.com/products` by the Express backend. The React frontend communicates **only** with the Express backend (`http://localhost:5000`).

## Features

- Browse all products in a responsive grid layout
- Search products through the backend API
- View full product details in a modal (image, brand, category, description, rating, stock, quantity selector)
- Add items to cart, update quantities, remove single items, or clear the entire cart
- Live cart badge in the navbar and cart summary card (`totalItems`, `uniqueItems`, `subtotal`, `tax` at 10%, `total`)
- Responsive design for desktop, tablet, and mobile screens

## Tech Stack

- **Frontend:** React 19, Vite, plain CSS
- **Backend:** Node.js, Express 5, CORS
- **Product Data Source:** `https://dummyjson.com/products` (online API)
- **Cart Storage:** In-memory array (`let cart = []`) in `server/server.js`

## Folder Structure

```text
FSD mt-2/
├── .gitignore
├── README.md
├── server/
│   ├── package.json
│   └── server.js
└── client/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── index.css
        └── components/
            ├── Navbar.jsx
            ├── SearchBar.jsx
            ├── ProductCard.jsx
            ├── ProductList.jsx
            ├── ProductDetails.jsx
            ├── CartItem.jsx
            └── Cart.jsx
```

## Backend API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | Get all products |
| `GET` | `/products/search?q=phone` | Search products by keyword |
| `GET` | `/products/:id` | Get a single product by ID |
| `POST` | `/cart` | Add an item to the cart |
| `GET` | `/cart` | Show all items in the cart |
| `PUT` | `/cart/:id` | Update item quantity (removes item if `<= 0`) |
| `DELETE` | `/cart/:id` | Delete one item from the cart |
| `DELETE` | `/cart/` | Delete all items from the cart |
| `GET` | `/cart/summary` | Get cart summary (item counts, subtotal, 10% tax, total) |

### Example JSON Bodies (for Postman)

`POST /cart`
```json
{
  "productId": 1,
  "quantity": 2
}
```

`PUT /cart/1`
```json
{
  "quantity": 3
}
```

## How to Run Locally

Requires Node.js installed (with built-in `fetch`, e.g., Node 18+).

### 1. Start the Express backend (Terminal 1)

```bash
cd server
npm install
npm start
```

Server runs at `http://localhost:5000`.

### 2. Start the React frontend (Terminal 2)

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

### 3. Build frontend for production

```bash
cd client
npm run build
```

## Notes

- No local database setup is required because products are loaded from `https://dummyjson.com/products`.
- The cart is stored in memory on the Express server, so restarting the server clears the cart.
- In `server/server.js`, `/products/search` is defined before `/products/:id` so Express does not treat `"search"` as a product ID.
