import CartItem from "./CartItem.jsx";

function Cart({
  items,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping
}) {
  if (items.length === 0) {
    return (
      <section className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some products from the store to see them here.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onContinueShopping}
        >
          Browse Products
        </button>
      </section>
    );
  }

  return (
    <section className="cart-layout">
      <div className="cart-list">
        <div className="cart-header">
          <h2>
            Your Cart ({summary.totalItems} {summary.totalItems === 1 ? "item" : "items"})
          </h2>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onClearCart}
          >
            Clear Cart
          </button>
        </div>

        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemoveItem}
          />
        ))}
      </div>

      <aside className="summary-card">
        <h3>Cart Summary</h3>
        <div className="summary-row">
          <span>Unique Products</span>
          <span>{summary.uniqueItems}</span>
        </div>
        <div className="summary-row">
          <span>Total Items</span>
          <span>{summary.totalItems}</span>
        </div>
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${Number(summary.subtotal).toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Tax (10%)</span>
          <span>${Number(summary.tax).toFixed(2)}</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total</span>
          <span>${Number(summary.total).toFixed(2)}</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary summary-back-btn"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </aside>
    </section>
  );
}

export default Cart;
