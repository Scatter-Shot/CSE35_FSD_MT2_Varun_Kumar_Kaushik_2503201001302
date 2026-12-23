const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;
const BASE_URL = "https://dummyjson.com/products";

app.use(cors());
app.use(express.json());

let cart = [];

app.get("/", (req, res) => {
  res.json({ message: "Shopping Cart API is running" });
});

app.get("/products", async (req, res) => {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      return res.status(response.status).json({ message: "Failed to fetch products" });
    }
    const data = await response.json();
    res.json(data.products);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching products" });
  }
});

app.get("/products/search", async (req, res) => {
  try {
    const query = (req.query.q || "").trim();
    if (!query) {
      const allResponse = await fetch(BASE_URL);
      if (!allResponse.ok) {
        return res.status(allResponse.status).json({ message: "Failed to fetch products" });
      }
      const allData = await allResponse.json();
      return res.json(allData.products);
    }

    const response = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      return res.status(response.status).json({ message: "Failed to search products" });
    }
    const data = await response.json();
    res.json(data.products);
  } catch (error) {
    res.status(500).json({ message: "Server error while searching products" });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid product id" });
    }

    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
      return res.status(404).json({ message: "Product not found" });
    }
    const product = await response.json();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching product" });
  }
});

app.post("/cart", async (req, res) => {
  try {
    const body = req.body || {};
    const productId = Number(body.productId ?? body.id);
    const quantity = body.quantity === undefined ? 1 : Number(body.quantity);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ message: "Please provide a valid productId" });
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({ message: "Quantity must be a positive whole number" });
    }

    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
      return res.status(200).json({ message: "Item quantity updated", cart });
    }

    const response = await fetch(`${BASE_URL}/${productId}`);
    if (!response.ok) {
      return res.status(404).json({ message: "Product not found" });
    }
    const product = await response.json();

    const newItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: quantity
    };

    cart.push(newItem);
    res.status(201).json({ message: "Item added to cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Server error while adding item to cart" });
  }
});

app.get("/cart", (req, res) => {
  res.json(cart);
});

app.get("/cart/summary", (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalValue = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxValue = subtotalValue * 0.1;
  const totalValue = subtotalValue + taxValue;

  res.json({
    totalItems: totalItems,
    uniqueItems: cart.length,
    subtotal: Number(subtotalValue.toFixed(2)),
    tax: Number(taxValue.toFixed(2)),
    total: Number(totalValue.toFixed(2))
  });
});

app.put("/cart/:id", (req, res) => {
  const body = req.body || {};
  const id = Number(req.params.id);
  const quantity = Number(body.quantity);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid cart item id" });
  }
  if (!Number.isInteger(quantity)) {
    return res.status(400).json({ message: "Quantity must be a whole number" });
  }

  const item = cart.find((entry) => entry.id === id);
  if (!item) {
    return res.status(404).json({ message: "Item not found in cart" });
  }

  if (quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
    return res.json({ message: "Item removed from cart", cart });
  }

  item.quantity = quantity;
  res.json({ message: "Cart item updated", item, cart });
});

app.delete("/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid cart item id" });
  }

  const exists = cart.some((entry) => entry.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Item not found in cart" });
  }

  cart = cart.filter((entry) => entry.id !== id);
  res.json({ message: "Item deleted from cart", cart });
});

app.delete("/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart deleted", cart });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
