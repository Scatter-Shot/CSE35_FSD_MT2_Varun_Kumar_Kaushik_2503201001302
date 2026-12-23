function Navbar({ page, setPage, cartCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => setPage("products")}
        >
          SimpleShop
        </button>

        <nav className="nav-links">
          <button
            type="button"
            className={page === "products" ? "nav-btn active" : "nav-btn"}
            onClick={() => setPage("products")}
          >
            Products
          </button>
          <button
            type="button"
            className={page === "cart" ? "nav-btn active" : "nav-btn"}
            onClick={() => setPage("cart")}
          >
            Cart
            <span className="cart-badge">{cartCount}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
