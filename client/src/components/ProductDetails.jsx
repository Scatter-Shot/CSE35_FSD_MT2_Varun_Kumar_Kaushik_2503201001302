import { useState } from "react";

function ProductDetails({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return null;
  }

  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : product.thumbnail;

  function handleAdd() {
    const safeQuantity = quantity < 1 ? 1 : quantity;
    onAddToCart(product.id, safeQuantity);
    onClose();
  }

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          X
        </button>

        <div className="detail-layout">
          <div className="detail-image-box">
            <img src={imageUrl} alt={product.title} className="detail-image" />
          </div>

          <div className="detail-info">
            <div className="detail-tags">
              <span className="product-category">{product.category}</span>
              {product.brand && <span className="detail-brand">{product.brand}</span>}
            </div>

            <h2 className="detail-title">{product.title}</h2>
            <p className="detail-description">{product.description}</p>

            <div className="detail-stats">
              <span className="detail-price">${Number(product.price).toFixed(2)}</span>
              <span>Rating: {product.rating}</span>
              <span>Stock: {product.stock}</span>
            </div>

            <div className="detail-quantity-row">
              <label htmlFor="detail-qty">Quantity</label>
              <div className="qty-controls">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <input
                  id="detail-qty"
                  type="number"
                  min="1"
                  className="qty-input"
                  value={quantity}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setQuantity(value >= 1 ? Math.floor(value) : 1);
                  }}
                />
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="detail-actions">
              <button type="button" className="btn btn-primary" onClick={handleAdd}>
                Add {quantity} to Cart
              </button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
