import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ProductList from "./components/ProductList.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import Cart from "./components/Cart.jsx";
import "./App.css";

const API_URL = "http://localhost:5000";

const EMPTY_SUMMARY = {
  totalItems: 0,
  uniqueItems: 0,
  subtotal: 0,
  tax: 0,
  total: 0
};

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [page, setPage] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [activeSearch, setActiveSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function showMessage(text) {
    setError("");
    setMessage(text);
    setTimeout(() => {
      setMessage((current) => (current === text ? "" : current));
    }, 2500);
  }

  function showError(text) {
    setMessage("");
    setError(text);
  }

  async function fetchProducts() {
    setLoadingProducts(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/products`);
      if (!response.ok) {
        throw new Error("Could not load products");
      }
      const data = await response.json();
      setProducts(data);
      setActiveSearch("");
    } catch (err) {
      showError("Unable to load products. Make sure the Express server is running on port 5000.");
    } finally {
      setLoadingProducts(false);
    }
  }

  async function fetchCartAndSummary() {
    try {
      const [cartResponse, summaryResponse] = await Promise.all([
        fetch(`${API_URL}/cart`),
        fetch(`${API_URL}/cart/summary`)
      ]);

      if (!cartResponse.ok || !summaryResponse.ok) {
        throw new Error("Could not load cart");
      }

      const cartData = await cartResponse.json();
      const summaryData = await summaryResponse.json();
      setCart(cartData);
      setSummary(summaryData);
    } catch (err) {
      showError("Unable to load cart from server.");
    }
  }

  useEffect(() => {
    fetchProducts();
    fetchCartAndSummary();
  }, []);

  async function handleSearch(query) {
    if (!query) {
      fetchProducts();
      return;
    }

    setLoadingProducts(true);
    setError("");
    try {
      const response = await fetch(
        `${API_URL}/products/search?q=${encodeURIComponent(query)}`
      );
      if (!response.ok) {
        throw new Error("Search failed");
      }
      const data = await response.json();
      setProducts(data);
      setActiveSearch(query);
    } catch (err) {
      showError("Unable to search products right now.");
    } finally {
      setLoadingProducts(false);
    }
  }

  async function handleViewDetails(productId) {
    setError("");
    try {
      const response = await fetch(`${API_URL}/products/${productId}`);
      if (!response.ok) {
        throw new Error("Product not found");
      }
      const product = await response.json();
      setSelectedProduct(product);
    } catch (err) {
      showError("Unable to load product details.");
    }
  }

  async function handleAddToCart(productId, quantity = 1) {
    try {
      const response = await fetch(`${API_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity })
      });
      if (!response.ok) {
        throw new Error("Failed to add item");
      }
      await fetchCartAndSummary();
      showMessage("Item added to cart");
    } catch (err) {
      showError("Unable to add item to cart.");
    }
  }

  async function handleUpdateQuantity(productId, quantity) {
    try {
      const response = await fetch(`${API_URL}/cart/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity })
      });
      if (!response.ok) {
        throw new Error("Failed to update quantity");
      }
      await fetchCartAndSummary();
    } catch (err) {
      showError("Unable to update item quantity.");
    }
  }

  async function handleRemoveItem(productId) {
    try {
      const response = await fetch(`${API_URL}/cart/${productId}`, {
        method: "DELETE"
      });
      if (!response.ok) {
        throw new Error("Failed to delete item");
      }
      await fetchCartAndSummary();
      showMessage("Item removed from cart");
    } catch (err) {
      showError("Unable to remove item from cart.");
    }
  }

  async function handleClearCart() {
    try {
      const response = await fetch(`${API_URL}/cart/`, {
        method: "DELETE"
      });
      if (!response.ok) {
        throw new Error("Failed to clear cart");
      }
      await fetchCartAndSummary();
      showMessage("Cart cleared");
    } catch (err) {
      showError("Unable to clear cart.");
    }
  }

  return (
    <div className="app">
      <Navbar
        page={page}
        setPage={setPage}
        cartCount={summary.totalItems}
      />

      <main className="container">
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {page === "products" ? (
          <>
            <div className="page-header">
              <h1>Products</h1>
              <p>
                {activeSearch
                  ? `Showing results for "${activeSearch}" (${products.length})`
                  : "Browse our collection powered by our Express API."}
              </p>
            </div>

            <SearchBar
              onSearch={handleSearch}
              onClear={fetchProducts}
              activeSearch={activeSearch}
            />

            <ProductList
              products={products}
              loading={loadingProducts}
              activeSearch={activeSearch}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
            />
          </>
        ) : (
          <Cart
            items={cart}
            summary={summary}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onContinueShopping={() => setPage("products")}
          />
        )}
      </main>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

export default App;
