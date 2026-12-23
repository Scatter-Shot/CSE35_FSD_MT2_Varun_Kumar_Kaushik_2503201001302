function CartItem({ item, onUpdateQuantity, onRemove }) {
  const lineTotal = (item.price * item.quantity).toFixed(2);

  return (
    <article className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-item-image" />

      <div className="cart-item-info">
        <h3 className="cart-item-title">{item.title}</h3>
        <p className="cart-item-price">${Number(item.price).toFixed(2)} each</p>
      </div>

      <div className="qty-controls">
        <button
          type="button"
          className="qty-btn"
          onClick={() => {
            if (item.quantity <= 1) {
              onRemove(item.id);
            } else {
              onUpdateQuantity(item.id, item.quantity - 1);
            }
          }}
        >
          -
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button
          type="button"
          className="qty-btn"
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
        >
          +
        </button>
      </div>

      <div className="cart-item-total">${lineTotal}</div>

      <button
        type="button"
        className="btn btn-danger"
        onClick={() => onRemove(item.id)}
      >
        Remove
      </button>
    </article>
  );
}

export default CartItem;
